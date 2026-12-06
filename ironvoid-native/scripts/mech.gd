extends CharacterBody3D
## Shared native unit controller. The arena owns mission state and weapon effects.
signal destroyed(unit: CharacterBody3D)

var pilot := false
var health := 100.0
var max_health := 100.0
var move_speed := 9.0
var heat := 0.0
var fuel := 100.0
var rounds := 160
var weapon_left: Dictionary = {}
var weapon_right: Dictionary = {}
var left_cooldown := 0.0
var right_cooldown := 0.0
var overheated := false
var pitch := 0.0
var camera: Camera3D
var pivot: Node3D
var jet_visuals: Array[MeshInstance3D] = []
var arena: Node3D
var target: CharacterBody3D
var alive := true
var first_person := false
var armor_color := Color(0.22, 0.48, 0.62)

func configure(is_player: bool, spec: Dictionary, left: Dictionary, right: Dictionary, mission: Node3D) -> void:
	pilot = is_player
	arena = mission
	max_health = float(spec.get("hp", 100)) * 1.6
	health = max_health
	move_speed = float(spec.get("speed", 9)) * 1.35
	weapon_left = left
	weapon_right = right
	if not pilot:
		armor_color = Color(0.65, 0.24, 0.17)
		rounds = 300

func _ready() -> void:
	collision_layer = 2
	collision_mask = 3
	floor_snap_length = 0.25
	var collider := CollisionShape3D.new()
	var shape := BoxShape3D.new()
	shape.size = Vector3(2.0, 3.2, 1.6)
	collider.shape = shape
	collider.position.y = 1.6
	add_child(collider)
	_build_model()
	if pilot:
		pivot = Node3D.new()
		pivot.position = Vector3(0, 2.7, 0)
		add_child(pivot)
		camera = Camera3D.new()
		camera.position = Vector3(0, 1.3, 8.0)
		camera.fov = 76.0
		pivot.add_child(camera)
		camera.make_current()

func _box(at: Vector3, dimensions: Vector3, tint: Color, glow := false) -> MeshInstance3D:
	var mesh := MeshInstance3D.new()
	var cube := BoxMesh.new()
	cube.size = dimensions
	mesh.mesh = cube
	var mat := StandardMaterial3D.new()
	mat.albedo_color = tint
	mat.metallic = 0.35
	mat.roughness = 0.65
	if glow:
		mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mesh.material_override = mat
	mesh.position = at
	add_child(mesh)
	return mesh

func _build_model() -> void:
	var dark := Color(0.12, 0.15, 0.18)
	_box(Vector3(0, 2.1, 0), Vector3(1.65, 1.1, 1.2), armor_color)
	_box(Vector3(0, 2.92, -0.1), Vector3(0.95, 0.52, 0.75), dark)
	_box(Vector3(0, 2.96, -0.49), Vector3(0.67, 0.18, 0.06), Color(0.25, 0.9, 1.0), true)
	for side in [-1.0, 1.0]:
		_box(Vector3(side * 0.57, 0.7, 0), Vector3(0.62, 1.4, 0.68), armor_color)
		_box(Vector3(side * 0.57, 0.18, -0.2), Vector3(0.78, 0.34, 1.0), dark)
		_box(Vector3(side * 1.14, 2.05, 0), Vector3(0.52, 0.78, 0.85), armor_color)
		_box(Vector3(side * 1.14, 1.88, -0.62), Vector3(0.38, 0.38, 1.35), dark)
		_box(Vector3(side * 0.51, 2.0, 0.78), Vector3(0.36, 0.66, 0.4), dark)
		var jet := _box(Vector3(side * 0.51, 1.25, 0.78), Vector3(0.19, 1.0, 0.19), Color(0.3, 0.75, 1.0), true)
		jet.visible = false
		jet_visuals.append(jet)

func aim_mouse(relative: Vector2) -> void:
	rotate_y(-relative.x * 0.0025)
	pitch = clampf(pitch - relative.y * 0.0025, -0.85, 0.8)
	pivot.rotation.x = pitch

func toggle_camera() -> void:
	first_person = not first_person
	camera.position = Vector3(0, 0.1, -0.7) if first_person else Vector3(0, 1.3, 8.0)

func _physics_process(delta: float) -> void:
	if not alive or not arena.get("running"):
		return
	left_cooldown = maxf(0, left_cooldown - delta)
	right_cooldown = maxf(0, right_cooldown - delta)
	heat = maxf(0, heat - 23.0 * delta)
	if overheated and heat < 45:
		overheated = false
	var motion := Vector3.ZERO
	var thrust := false
	if pilot:
		var controls := Input.mouse_mode == Input.MOUSE_MODE_CAPTURED
		if controls:
			var x := float(Input.is_physical_key_pressed(KEY_D)) - float(Input.is_physical_key_pressed(KEY_A))
			var z := float(Input.is_physical_key_pressed(KEY_S)) - float(Input.is_physical_key_pressed(KEY_W))
			motion = global_transform.basis * Vector3(x, 0, z).normalized()
			thrust = Input.is_physical_key_pressed(KEY_SPACE) and fuel > 0
			if Input.is_physical_key_pressed(KEY_SHIFT):
				motion *= 1.35
			if Input.is_mouse_button_pressed(MOUSE_BUTTON_LEFT):
				_fire(false)
			if Input.is_mouse_button_pressed(MOUSE_BUTTON_RIGHT):
				_fire(true)
	elif is_instance_valid(target) and target.get("alive"):
		var offset := target.global_position - global_position
		offset.y = 0
		if offset.length() > 0.1:
			rotation.y = lerp_angle(rotation.y, atan2(-offset.x, -offset.z), minf(1, delta * 4))
		if offset.length() > 17:
			motion = offset.normalized() * 0.65
		if offset.length() < 80:
			_fire(false)
	velocity.x = move_toward(velocity.x, motion.x * move_speed, delta * 40)
	velocity.z = move_toward(velocity.z, motion.z * move_speed, delta * 40)
	if thrust and global_position.y < 16:
		velocity.y = minf(12, velocity.y + delta * 35)
		fuel = maxf(0, fuel - delta * 22)
	elif not is_on_floor():
		velocity.y -= 18.0 * delta
	else:
		velocity.y = 0
		fuel = minf(100, fuel + delta * 20)
	for jet in jet_visuals:
		jet.visible = thrust
		jet.scale.y = 0.8 + randf() * 0.5 if thrust else 1.0
	move_and_slide()

func _fire(right: bool) -> void:
	if overheated or (right_cooldown if right else left_cooldown) > 0:
		return
	var weapon: Dictionary = weapon_right if right else weapon_left
	if weapon.is_empty():
		return
	var energy := bool(weapon.get("energy", false))
	if not energy and rounds <= 0:
		return
	var cost := float(weapon.get("heat", 5))
	if heat + cost > 100:
		overheated = true
		return
	if right:
		right_cooldown = float(weapon.get("rate", 0.3))
	else:
		left_cooldown = float(weapon.get("rate", 0.3))
	heat += cost
	if not energy:
		rounds -= 1
	var muzzle := to_global(Vector3(1.14 if right else -1.14, 1.88, -1.3))
	var direction := -global_transform.basis.z
	if pilot:
		var aim: Vector3 = arena.call("aim_point", camera, self)
		direction = (aim - muzzle).normalized()
	elif is_instance_valid(target):
		direction = (target.global_position + Vector3.UP * 1.8 - muzzle).normalized()
	arena.call("fire_shot", self, muzzle, direction, weapon)

func damage(amount: float) -> void:
	if not alive:
		return
	health = maxf(0, health - amount)
	if health <= 0:
		alive = false
		collision_layer = 0
		collision_mask = 0
		destroyed.emit(self)
		hide()
		set_physics_process(false)
