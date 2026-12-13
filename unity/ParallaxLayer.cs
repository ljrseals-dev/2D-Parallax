using UnityEngine;

[System.Serializable]
public class ParallaxLayer
{
    public Sprite sprite;
    [Range(0f, 2f)] public float scrollFactor = 1f;
    [Range(0f, 2f)] public float verticalFactor = 0.5f;
    public bool repeatX = true;
    public float yOffset = 0f;
    public Color tint = Color.white;

    [HideInInspector] public float tileWidth;
}
