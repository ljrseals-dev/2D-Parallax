class_name ParallaxLayer
extends Node2D

@export var texture: Texture2D
@export var scroll_factor: float = 1.0
@export var vertical_factor: float = 0.5
@export var repeat_x: bool = true
@export var y_offset: float = 0.0
@export var tint: Color = Color.WHITE

var _tile_w: float = 0.0

func _ready() -> void:
	if texture:
		_tile_w = texture.get_width()
		z_index = int(scroll_factor * 100)  # farther = drawn first
	else:
		push_warning("ParallaxLayer has no texture")

func draw_with_camera(camera_x: float, camera_y: float, viewport_w: float) -> void:
	if _tile_w <= 0.0:
		return
	var offset_x := camera_x * scroll_factor
	var y := -camera_y * vertical_factor + y_offset
	var start_x := offset_x - viewport_w * 0.5
	# first tile index so it starts left of the viewport
	var first := floori(start_x / _tile_w)
	var count := ceili(viewport_w / _tile_w) + 2
	for i in range(count):
		var tx := (first + i) * _tile_w - offset_x
		var rect := Rect2(Vector2(tx, y), texture.get_size())
		draw_texture_rect(texture, rect, false, tint)
