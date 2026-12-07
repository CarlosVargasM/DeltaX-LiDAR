import { number } from './csv.mjs';

export function analyze(input) {
    const points = input.map((row, i) => ['x', 'y', 'z'].map(key => number(row, key, i, { min: -Infinity })));
    const bounds = points.reduce((box, point) => ({
        min: box.min.map((value, i) => Math.min(value, point[i])),
        max: box.max.map((value, i) => Math.max(value, point[i])),
    }), { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] });
    const cells = new Map();
    const size = Math.max(1, (bounds.max[0] - bounds.min[0]) / 100, (bounds.max[1] - bounds.min[1]) / 100);
    for (const [x, y, z] of points) {
        const col = Math.floor((x - bounds.min[0]) / size);
        const row = Math.floor((y - bounds.min[1]) / size);
        const key = row + ',' + col;
        const cell = cells.get(key) ?? [col, row, 0, Infinity, -Infinity, 0];
        cell[2]++;
        cell[3] = Math.min(cell[3], z);
        cell[4] = Math.max(cell[4], z);
        cell[5] += z;
        cells.set(key, cell);
    }
    const rows = [...cells.values()].map(([col, row, count, low, high, sum]) => [
        bounds.min[0] + col * size, bounds.min[1] + row * size, size, count, low, high, sum / count, high - low,
    ]);
    return {
        columns: ['X oeste (m)', 'Y sur (m)', 'Lado (m)', 'Puntos', 'Z mínima (m)', 'Z máxima (m)', 'Z media (m)', 'Relieve (m)'],
        rows, summary: points.length + ' puntos · ' + rows.length + ' celdas con observaciones',
    };
}
