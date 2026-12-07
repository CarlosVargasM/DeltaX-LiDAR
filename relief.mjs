export function renderRelief(canvas, rows) {
    const origin = rows[0];
    const low = Math.min(...rows.map(row => row[6]));
    const high = Math.max(...rows.map(row => row[6]));
    const points = rows.map(([x, y, size, , , , elevation]) => {
        const east = (x - origin[0]) / size;
        const north = (y - origin[1]) / size;
        const height = (elevation - low) / (high - low || 1);
        return { x: east - north, y: (east + north) * .5 - 30 * height, height, depth: east + north };
    }).sort((a, b) => a.depth - b.depth);
    const left = Math.min(...points.map(point => point.x));
    const right = Math.max(...points.map(point => point.x));
    const top = Math.min(...points.map(point => point.y));
    const bottom = Math.max(...points.map(point => point.y));
    const scale = Math.min((canvas.width - 24) / Math.max(1, right - left),
        (canvas.height - 32) / Math.max(1, bottom - top));
    const context = canvas.getContext('2d');
    context.fillStyle = '#10120d';
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (const point of points) {
        context.fillStyle = 'hsl(' + (125 - point.height * 77) + ' 82% 58%)';
        context.fillRect(10 + (point.x - left) * scale, 8 + (point.y - top) * scale, 4, 4);
    }
    context.fillStyle = '#f5f5ee';
    context.font = '14px sans-serif';
    context.fillText('Elevación media (m) · verde ' + low.toFixed(2) + ' / amarillo ' + high.toFixed(2), 10, canvas.height - 6);
    canvas.hidden = false;
}
