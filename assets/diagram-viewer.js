const diagram = document.querySelector('[data-diagram-viewer]');

if (diagram) {
  const frame = diagram.querySelector('[data-diagram-frame]');
  const image = frame.querySelector('img');
  const controls = diagram.querySelector('[data-diagram-controls]');
  const readout = controls.querySelector('output');
  const fitButton = controls.querySelector('[data-zoom="fit"]');
  const actualButton = controls.querySelector('[data-zoom="actual"]');
  const zoomOut = controls.querySelector('[data-zoom="out"]');
  const zoomIn = controls.querySelector('[data-zoom="in"]');
  const diagramWidth = Number(image.getAttribute('width'));
  const startY = Number(diagram.dataset.diagramStartY ?? .48);
  const maxZoom = 2;
  const zoomStep = Math.SQRT2;
  let zoom = null;

  function fitZoom() {
    return Math.min(1, frame.clientWidth / diagramWidth);
  }

  function renderZoom() {
    const scale = zoom ?? fitZoom();
    image.style.width = zoom === null ? '' : `${Math.round(diagramWidth * scale)}px`;
    readout.value = `${Math.max(1, Math.round(scale * 100))}%`;
    fitButton.setAttribute('aria-pressed', String(zoom === null));
    actualButton.setAttribute('aria-pressed', String(zoom === 1));
    zoomOut.disabled = zoom === null;
    zoomIn.disabled = scale >= maxZoom;
  }

  function changeZoom(nextZoom) {
    const atLeftEdge = frame.scrollLeft === 0;
    const centerX = (frame.scrollLeft + frame.clientWidth / 2) / image.clientWidth;
    const centerY = image.clientHeight <= frame.clientHeight
      ? startY
      : (frame.scrollTop + frame.clientHeight / 2) / image.clientHeight;
    zoom = nextZoom <= fitZoom() ? null : Math.min(maxZoom, nextZoom);
    renderZoom();
    if (zoom === null) return;

    frame.scrollLeft = atLeftEdge ? 0 : centerX * image.clientWidth - frame.clientWidth / 2;
    frame.scrollTop = centerY * image.clientHeight - frame.clientHeight / 2;
  }

  fitButton.addEventListener('click', () => changeZoom(0));
  actualButton.addEventListener('click', () => changeZoom(1));
  zoomOut.addEventListener('click', () => changeZoom((zoom ?? fitZoom()) / zoomStep));
  zoomIn.addEventListener('click', () => changeZoom((zoom ?? fitZoom()) * zoomStep));
  new ResizeObserver(renderZoom).observe(frame);
  controls.hidden = false;
  renderZoom();
}
