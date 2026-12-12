import { number } from './csv.mjs';

export function analyze(input, cellSize, anchor = null) {
    if(!Array.isArray(input)||!input.length)throw Error('No hay puntos XYZ');
    if(anchor!==null&&(!Array.isArray(anchor)||anchor.length!==2||!anchor.every(Number.isFinite)))throw Error('Origen de cuadrícula inválido');
    if(anchor!==null&&(!Number.isFinite(cellSize)||cellSize<=0))throw Error('Para comparar levantamientos, indica un lado de celda fijo');
    const points = input.map((row, i) => ['x', 'y', 'z'].map(key => number(row, key, i, { min: -Infinity })));
    const bounds = points.reduce((box, point) => ({
        min: box.min.map((value, i) => Math.min(value, point[i])),
        max: box.max.map((value, i) => Math.max(value, point[i])),
    }), { min: [Infinity, Infinity, Infinity], max: [-Infinity, -Infinity, -Infinity] });
    const cells = new Map();
    const size = cellSize ?? Math.max(1, (bounds.max[0] - bounds.min[0]) / 100, (bounds.max[1] - bounds.min[1]) / 100);
    if (!Number.isFinite(size) || size <= 0 ||
        [0, 1].some(axis => !Number.isSafeInteger(Math.floor((bounds.max[axis] - bounds.min[axis]) / size)))) {
        throw new Error('El lado de celda no admite la extensión de estas coordenadas.');
    }
    const origin=anchor??bounds.min.slice(0,2);
    if([0,1].some(axis=>[bounds.min[axis],bounds.max[axis]].some(v=>!Number.isSafeInteger(Math.floor((v-origin[axis])/size)))))throw Error('Origen o resolución fuera del rango numérico');
    for (const [x, y, z] of points) {
        const col = Math.floor((x - origin[0]) / size);
        const row = Math.floor((y - origin[1]) / size);
        const key = row + ',' + col;
        const cell = cells.get(key) ?? [col, row, 0, Infinity, -Infinity, 0];
        cell[2]++;
        cell[3] = Math.min(cell[3], z);
        cell[4] = Math.max(cell[4], z);
        cell[5] += z;
        cells.set(key, cell);
    }
    const rows = [...cells.values()].map(([col, row, count, low, high, sum]) => [
        origin[0] + col * size, origin[1] + row * size, size, count, low, high, sum / count, high - low,
    ]);
    return {
        columns: ['X oeste (m)', 'Y sur (m)', 'Lado (m)', 'Puntos', 'Z mínima (m)', 'Z máxima (m)', 'Z media (m)', 'Relieve (m)'],
        rows, cellSize: size, gridOrigin:origin, summary: points.length + ' puntos · ' + rows.length + ' celdas con observaciones',
    };
}
