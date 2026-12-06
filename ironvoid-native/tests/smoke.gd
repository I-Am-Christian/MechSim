extends SceneTree

func _initialize() -> void:
	call_deferred("_run")

func _run() -> void:
	var scene := load("res://scenes/combat_arena.tscn") as PackedScene
	if scene == null:
		quit(1)
		return
	var arena := scene.instantiate()
	root.add_child(arena)
	await process_frame
	var catalog: Dictionary = arena.get("catalog")
	var player: CharacterBody3D = arena.get("player")
	var enemies: Array = arena.get("enemies")
	if catalog.get("weapons", []).size() < 21 or catalog.get("chassis", []).size() < 25 or not is_instance_valid(player) or enemies.size() != 3:
		push_error("Native catalog or mission failed to load")
		quit(1)
		return
	for unit in enemies:
		unit.call("damage", 100000.0)
	await physics_frame
	await physics_frame
	if not arena.get("cleared"):
		push_error("Patrol clearance did not update")
		quit(1)
		return
	player.global_position = arena.get("extraction")
	await physics_frame
	await physics_frame
	if not arena.get("finished"):
		push_error("Extraction did not complete")
		quit(1)
		return
	print("IRONVOID native smoke test passed")
	quit(0)
