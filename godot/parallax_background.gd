class_name ParallaxBackground
extends Node2D

@export var layers: Array[ParallaxLayer] = []
@export var camera_path: NodePath
@export var debug_draw: bool = false
@export var freeze_camera: bool = false

var _camera: Camera2D
var _frozen_pos: Vector2 = Vector2.ZERO

func _ready() -> void:
	if camera_path:
		_camera = get_node(camera_path)
	if layers.is_empty():
		push_warning("ParallaxBackground has no layers configured")
	for l in layers:
		if l and not l.is_inside_tree():
			add_child(l)

func _process(_dt: float) -> void:
	if _camera == null:
		return
	if freeze_camera and _frozen_pos == Vector2.ZERO:
		_frozen_pos = _camera.get_screen_center_position()
	var cam_pos := _frozen_pos if freeze_camera else _camera.get_screen_center_position()
	var vw := get_viewport_rect().size.x
	queue_redraw()
	for l in layers:
		if l:
			l.draw_with_camera(cam_pos.x, cam_pos.y, vw)

func _draw() -> void:
	if not debug_draw:
		return
	var y := 20.0
	draw_string(ThemeDB.fallback_font, Vector2(10, y), "Parallax Debug", HORIZONTAL_ALIGNMENT_LEFT, -1, 16, Color.YELLOW)
	y += 22
	for i in layers.size():
		var l = layers[i]
		if l:
			var txt := "L%d  factor=%.2f  vfactor=%.2f  yoff=%.0f" % [i, l.scroll_factor, l.vertical_factor, l.y_offset]
			draw_string(ThemeDB.fallback_font, Vector2(10, y), txt, HORIZONTAL_ALIGNMENT_LEFT, -1, 14, Color.WHITE)
			y += 18
