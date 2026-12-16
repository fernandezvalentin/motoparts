import { test } from "node:test";
import assert from "node:assert/strict";
import { generarDatosDemo } from "./datos.js";

const hoy = new Date("2026-11-19T15:00:00.000Z");
const { productos, ventas, facturas } = generarDatosDemo(hoy);

test("los productos tienen SKU único y datos válidos", () => {
  const skus = productos.map((p) => p.sku.toLowerCase());
  assert.equal(new Set(skus).size, skus.length);
  for (const p of productos) {
    assert.ok(p.nombre.trim());
    assert.ok(p.precio > p.precioLista, `${p.sku}: el precio tiene que superar al costo`);
    assert.ok(p.stockActual >= 0 && p.stockMinimo >= 0);
  }
  assert.ok(productos.some((p) => p.stockActual === 0), "hay productos sin stock");
  assert.ok(productos.some((p) => p.stockActual > 0 && p.stockActual <= p.stockMinimo), "hay productos con stock crítico");
});

test("las ventas son coherentes y no están en el futuro", () => {
  const skus = new Set(productos.map((p) => p.sku));
  assert.ok(ventas.length > 50);
  for (const v of ventas) {
    assert.ok(new Date(v.fechaVenta) <= hoy, "venta en el futuro");
    assert.ok(v.detalles.length > 0);
    const subtotal = v.detalles.reduce((s, d) => s + d.cantidad * d.precioUnitario, 0);
    assert.equal(v.total, Math.round(subtotal * (1 - v.descuentoPorcentaje / 100) * 100) / 100);
    for (const d of v.detalles) assert.ok(skus.has(d.sku), `SKU inexistente: ${d.sku}`);
  }
  const hoyISO = hoy.toISOString().slice(0, 10);
  assert.ok(ventas.some((v) => v.fechaVenta.startsWith(hoyISO)), "hay ventas de hoy");
});

test("las ventas están siempre en horario de comercio (hora de Argentina)", () => {
  // Reinicio del mediodía, de madrugada, de noche y manual a la hora de apertura
  for (const momento of ["2026-11-19T15:07:00Z", "2026-11-19T06:07:00Z", "2026-11-20T01:30:00Z", "2026-11-19T12:03:00Z", "2026-11-19T17:30:00Z", "2026-11-19T19:20:00Z"]) {
    const ahora = new Date(momento);
    for (const v of generarDatosDemo(ahora).ventas) {
      const fecha = new Date(v.fechaVenta);
      assert.ok(fecha <= ahora, `venta en el futuro (${momento})`);
      const horaAR = (fecha.getUTCHours() + 21) % 24;
      assert.ok((horaAR >= 9 && horaAR < 13) || (horaAR >= 16 && horaAR < 20), `${v.fechaVenta} fuera de horario (${momento})`);
    }
  }
});

test("el reinicio del mediodía deja ventas de esta mañana", () => {
  const mediodia = new Date("2026-11-19T15:07:00Z"); // 12:07 en Argentina
  const deHoy = generarDatosDemo(mediodia).ventas.filter((v) => v.fechaVenta >= "2026-11-19T12:00:00.000Z");
  assert.equal(deHoy.length, 5);
});

test("las facturas cubren todos los estados y tienen fechas válidas", () => {
  const estados = new Set(facturas.map((f) => f.estado));
  for (const e of ["Pendiente", "Pagado", "Vencido"]) assert.ok(estados.has(e));
  for (const f of facturas) {
    assert.match(f.fechaEmision, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(f.fechaVencimiento >= f.fechaEmision);
  }
});

test("los datos son los mismos en cada reinicio del mismo día", () => {
  assert.deepEqual(generarDatosDemo(hoy), { productos, ventas, facturas });
});
