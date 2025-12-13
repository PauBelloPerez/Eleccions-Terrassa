// hover-outline.js
(function () {
  function enableHoverOutline(map, sourceId, fillLayerId, baseLineLayerId, opts = {}) {
    const highlightColor = opts.highlightColor || "#000";
    const highlightWidth = opts.highlightWidth ?? 3; // <-- cambia aquí el grosor
    const hoverLineLayerId = opts.hoverLineLayerId || (baseLineLayerId + "-hover");

    // Crea la capa hover (si no existe) por encima de la capa base
    if (!map.getLayer(hoverLineLayerId)) {
      // intenta colocarla justo encima de la capa base de líneas si existe
      const before = map.getLayer(baseLineLayerId) ? undefined : undefined;

      map.addLayer(
        {
          id: hoverLineLayerId,
          type: "line",
          source: sourceId,
          paint: {
            "line-color": highlightColor,
            "line-width": highlightWidth,
          },
          // Oculta por defecto (no hay feature con id -1)
          filter: ["==", "$id", -1],
        },
        before
      );

      // Si quieres asegurarte de que está arriba del todo:
      // map.moveLayer(hoverLineLayerId);
    } else {
      // Si ya existe, actualiza estilo por si has cambiado opts
      map.setPaintProperty(hoverLineLayerId, "line-color", highlightColor);
      map.setPaintProperty(hoverLineLayerId, "line-width", highlightWidth);
    }

    let hoveredId = null;

    map.on("mousemove", fillLayerId, (e) => {
      if (!e.features || !e.features.length) return;

      map.getCanvas().style.cursor = "pointer";
      const id = e.features[0].id;

      if (id === undefined || id === null) return; // sin feature.id no se puede

      if (hoveredId !== id) {
        hoveredId = id;
        map.setFilter(hoverLineLayerId, ["==", "$id", hoveredId]);
      }
    });

    map.on("mouseleave", fillLayerId, () => {
      map.getCanvas().style.cursor = "";
      hoveredId = null;
      map.setFilter(hoverLineLayerId, ["==", "$id", -1]);
    });

    return { hoverLineLayerId };
  }

  window.enableHoverOutline = enableHoverOutline;
})();
