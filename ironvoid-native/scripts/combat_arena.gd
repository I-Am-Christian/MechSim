extends Node3D
## Native first mission: eliminate the patrol, then return to extraction.
const MECH = preload("res://scripts/mech.gd")
var catalog: Dictionary
var player: CharacterBody3D
var enemies: Array[CharacterBody3D] = []
var running := true
var finished := false
var cleared := false
var extraction := Vector3(0, 0, 16)
var hud: Label
var center: Label
var beacon: MeshInstance3D
var mission_time := 0.0

func _ready() -> void:
	var file := FileAccess.open("res://data/catalog.json", FileAccess.READ)
	var parsed: Variant = JSON.parse_string(file.get_as_text())
	catalog = parsed if parsed is Dictionary else {}
	_build_world()
	_build_hud()
	player = _spawn(true, Vector3(0, 0.1, 3), "Striker", "Pulse", "Laser")
	for pos in [Vector3(-20, 0.1, -36), Vector3(0, 0.1, -52), Vector3(21, 0.1, -40)]:
		var unit := _spawn(false, pos, "Scout", "Pulse", "Pulse")
		unit.set("target", player)
		enemies.append(unit)
	if DisplayServer.get_name() != "headless":
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED

func _lookup(group: String, id: String) -> Dictionary:
	for item in catalog.get(group, []):
		if item.get("id") == id:
			return item
	return {}

func _spawn(is_player: bool, at: Vector3, chassis_id: String, left: String, right: String) -> CharacterBody3D:
	var unit: CharacterBody3D = MECH.new()
	unit.position = at
	unit.call("configure", is_player, _lookup("chassis", chassis_id), _lookup("weapons", left), _lookup("weapons", right), self)
	add_child(unit)
	unit.connect("destroyed", _unit_destroyed)
	return unit

func _build_world() -> void:
	var world := WorldEnvironment.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.18, 0.23, 0.29)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.64, 0.71, 0.85)
	env.ambient_light_energy = 0.85
	world.environment = env
	add_child(world)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-55, -30, 0)
	sun.light_color = Color(1, 0.89, 0.73)
	sun.light_energy = 1.1
	sun.shadow_enabled = true
	add_child(sun)
	_block(Vector3(0, -0.55, 0), Vector3(180, 1, 180), Color(0.23, 0.25, 0.26))
	for x in [-86.0, 86.0]:
		_block(Vector3(x, 2, 0), Vector3(2, 4, 174), Color(0.17, 0.2, 0.23))
	for z in [-86.0, 86.0]:
		_block(Vector3(0, 2, z), Vector3(174, 4, 2), Color(0.17, 0.2, 0.23))
	for at in [Vector3(-35, 2, -18), Vector3(35, 2, -22), Vector3(-28, 2, 18), Vector3(30, 2, 24)]:
		_block(at, Vector3(7, 4, 8), Color(0.3, 0.33, 0.37))
	beacon = MeshInstance3D.new()
	var ring := TorusMesh.new()
	ring.inner_radius = 4.2
	ring.outer_radius = 4.6
	beacon.mesh = ring
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.albedo_color = Color(0.9, 0.58, 0.14)
	beacon.material_override = mat
	beacon.position = extraction + Vector3.UP * 0.12
	add_child(beacon)

func _block(at: Vector3, size: Vector3, tint: Color) -> void:
	var body := StaticBody3D.new()
	body.position = at
	body.collision_layer = 1
	var mesh := MeshInstance3D.new()
	var cube := BoxMesh.new()
	cube.size = size
	mesh.mesh = cube
	var material := StandardMaterial3D.new()
	material.albedo_color = tint
	mesh.material_override = material
	body.add_child(mesh)
	var collision := CollisionShape3D.new()
	var shape := BoxShape3D.new()
	shape.size = size
	collision.shape = shape
	body.add_child(collision)
	add_child(body)

func _build_hud() -> void:
	var canvas := CanvasLayer.new()
	add_child(canvas)
	hud = Label.new()
	hud.position = Vector2(24, 18)
	hud.add_theme_font_size_override("font_size", 20)
	hud.add_theme_color_override("font_shadow_color", Color.BLACK)
	hud.add_theme_constant_override("shadow_offset_x", 2)
	hud.add_theme_constant_override("shadow_offset_y", 2)
	canvas.add_child(hud)
	var cross := CenterContainer.new()
	canvas.add_child(cross)
	cross.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	cross.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var reticle := Label.new()
	reticle.text = "+"
	reticle.add_theme_font_size_override("font_size", 28)
	reticle.mouse_filter = Control.MOUSE_FILTER_IGNORE
	cross.add_child(reticle)
	center = Label.new()
	canvas.add_child(center)
	center.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_WIDE)
	center.offset_top = -75
	center.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	center.add_theme_font_size_override("font_size", 18)
	center.text = "WASD Move  |  Shift Sprint  |  Space Jets  |  LMB Cannon  |  RMB Laser  |  V Camera  |  Esc Mouse  |  R Restart"

func aim_point(cam: Camera3D, shooter: CharacterBody3D) -> Vector3:
	var pos := cam.global_position
	var end := pos - cam.global_transform.basis.z * 500
	var query := PhysicsRayQueryParameters3D.create(pos, end, 3, [shooter.get_rid()])
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	return hit.get("position", end)

func fire_shot(shooter: CharacterBody3D, origin: Vector3, direction: Vector3, weapon: Dictionary) -> void:
	if not running:
		return
	var end := origin + direction * float(weapon.get("range", 100))
	var query := PhysicsRayQueryParameters3D.create(origin, end, 3, [shooter.get_rid()])
	var hit := get_world_3d().direct_space_state.intersect_ray(query)
	if not hit.is_empty():
		end = hit["position"]
		var unit: Object = hit["collider"]
		if unit.has_method("damage") and unit.get("pilot") != shooter.get("pilot"):
			var damage := float(weapon.get("dmg", 10))
			if not shooter.get("pilot"):
				damage *= 0.23
			unit.call("damage", damage)
	_tracer(origin, end, bool(weapon.get("energy", false)))

func _tracer(from: Vector3, to: Vector3, energy: bool) -> void:
	var length := from.distance_to(to)
	if length < 0.01:
		return
	var beam := MeshInstance3D.new()
	var cylinder := CylinderMesh.new()
	cylinder.top_radius = 0.055 if energy else 0.025
	cylinder.bottom_radius = cylinder.top_radius
	cylinder.height = length
	cylinder.radial_segments = 6
	beam.mesh = cylinder
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.albedo_color = Color(1, 0.12, 0.12) if energy else Color(1, 0.83, 0.36)
	beam.material_override = mat
	add_child(beam)
	beam.global_position = (from + to) * 0.5
	beam.quaternion = Quaternion(Vector3.UP, (to - from).normalized())
	get_tree().create_timer(0.12 if energy else 0.065).timeout.connect(beam.queue_free)

func _unit_destroyed(unit: CharacterBody3D) -> void:
	if unit == player:
		_end(false)

func _physics_process(delta: float) -> void:
	if not is_instance_valid(player):
		return
	if running:
		mission_time += delta
	var remaining := 0
	for unit in enemies:
		if unit.get("alive"):
			remaining += 1
	if remaining == 0 and not cleared:
		cleared = true
		(beacon.material_override as StandardMaterial3D).albedo_color = Color(0.2, 1, 0.45)
	if running and cleared and player.global_position.distance_to(extraction) < 4.2:
		_end(true)
	var objective := "Destroy hostile patrol: %d remaining" % remaining
	if cleared:
		objective = "Return to green extraction ring"
	if finished:
		objective = "MISSION COMPLETE" if player.get("alive") else "MECH LOST"
	hud.text = "IRONVOID  //  NATIVE FIELD TEST\n%s\nHull %.0f / %.0f    Heat %.0f%%    Jet fuel %.0f%%\nCannon ammunition %d    Mission time %.0fs" % [objective, player.get("health"), player.get("max_health"), player.get("heat"), player.get("fuel"), player.get("rounds"), mission_time]

func _end(success: bool) -> void:
	running = false
	finished = true
	Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
	center.text = ("Extraction successful." if success else "Your mech was destroyed.") + "  Press R to restart."

func _unhandled_input(event: InputEvent) -> void:
	if event is InputEventMouseMotion and running and Input.mouse_mode == Input.MOUSE_MODE_CAPTURED:
		player.call("aim_mouse", event.relative)
	elif event is InputEventKey and event.pressed and not event.echo:
		match event.physical_keycode:
			KEY_ESCAPE:
				Input.mouse_mode = Input.MOUSE_MODE_VISIBLE
			KEY_V:
				if running:
					player.call("toggle_camera")
			KEY_R:
				get_tree().reload_current_scene()
	elif event is InputEventMouseButton and event.pressed and running:
		Input.mouse_mode = Input.MOUSE_MODE_CAPTURED
