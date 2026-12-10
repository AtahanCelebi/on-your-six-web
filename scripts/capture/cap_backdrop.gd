extends SceneTree
## Website capture: renders the game's own MenuBackdrop (procedural night street) with no UI and saves a PNG.
## Lives in website/ (ignored by Godot via .gdignore); run it by absolute path from the repository root:
##   & $GODOT --path . --resolution 2560x1080 --script "<repo>/website/scripts/capture/cap_backdrop.gd" -- <out.png> 240 <mood>
## Mood: 0, 1 or 2 (MenuBackdrop.Mood). The site uses mood 0 (hero) and mood 2 (closing section).
func _initialize() -> void:
	_run.call_deferred()

func _run() -> void:
	var args: PackedStringArray = OS.get_cmdline_user_args()
	var bd: MenuBackdrop = MenuBackdrop.new()
	if args.size() > 2:
		bd.mood = int(args[2]) as MenuBackdrop.Mood
	root.add_child(bd)
	for i: int in int(args[1]):
		await physics_frame
	await RenderingServer.frame_post_draw
	root.get_viewport().get_texture().get_image().save_png(args[0])
	print("saved ", args[0])
	quit()
