using UnityEngine;

public class ParallaxBackground : MonoBehaviour
{
    public Transform cameraTransform;
    public ParallaxLayer[] layers;
    public bool debugMode = false;
    public KeyCode freezeKey = KeyCode.F;

    private SpriteRenderer[] _renderers;
    private float _viewHalfW;
    private bool _frozen = false;
    private Vector3 _frozenCamPos;

    void Start()
    {
        if (layers == null || layers.Length == 0)
        {
            Debug.LogWarning("ParallaxBackground has no layers configured");
            return;
        }

        _renderers = new SpriteRenderer[layers.Length];
        _viewHalfW = Camera.main != null
            ? Camera.main.orthographicSize * Camera.main.aspect
            : 10f;

        for (int i = 0; i < layers.Length; i++)
        {
            var go = new GameObject($"ParallaxLayer_{i}");
            go.transform.SetParent(transform);
            var sr = go.AddComponent<SpriteRenderer>();
            sr.sprite = layers[i].sprite;
            sr.color = layers[i].tint;
            sr.sortingOrder = -100 + i; // back to front
            layers[i].tileWidth = layers[i].sprite != null
                ? layers[i].sprite.bounds.size.x
                : 1f;
            _renderers[i] = sr;
        }
    }

    void LateUpdate()
    {
        if (!cameraTransform) return;

        if (Input.GetKeyDown(freezeKey))
        {
            _frozen = !_frozen;
            if (_frozen) _frozenCamPos = cameraTransform.position;
        }

        float cx = _frozen ? _frozenCamPos.x : cameraTransform.position.x;
        float cy = _frozen ? _frozenCamPos.y : cameraTransform.position.y;

        for (int i = 0; i < layers.Length; i++)
        {
            var L = layers[i];
            float x = cx * L.scrollFactor;
            float y = -cy * L.verticalFactor + L.yOffset;

            // Seamless wrap: snap to tile grid (baseline approach)
            if (L.repeatX && L.tileWidth > 0f)
                x = Mathf.Round(x / L.tileWidth) * L.tileWidth;

            _renderers[i].transform.position = new Vector3(x, y, 10f + i * 0.01f);
        }
    }

    void OnGUI()
    {
        if (!debugMode) return;
        GUILayout.BeginArea(new Rect(10, 10, 320, 200));
        GUILayout.Label("Parallax Debug (F = freeze camera)");
        for (int i = 0; i < layers.Length; i++)
        {
            var L = layers[i];
            GUILayout.Label($"L{i}  factor={L.scrollFactor:F2}  v={L.verticalFactor:F2}  yoff={L.yOffset:F0}");
        }
        GUILayout.EndArea();
    }
}
