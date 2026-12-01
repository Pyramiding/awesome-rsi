const plot = { width: 380, height: 244, padding: 25 };
const colors = {
  background: "#211a17",
  grid: "#49362d",
  axis: "#6c5244",
  route: "#ffad79",
  visited: "#aaddd0",
  unvisited: "#b39d8e",
  ink: "#211a17",
  base: "#f5dbbe",
};

function make(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function projection(sites) {
  const xs = sites.map(site => site.x);
  const ys = sites.map(site => site.y);
  const west = Math.min(-2, ...xs);
  const east = Math.max(2, ...xs);
  const top = Math.min(-2, ...ys);
  const bottom = Math.max(2, ...ys);
  const cell = Math.min(
    (plot.width - 2 * plot.padding) / (east - west),
    (plot.height - 2 * plot.padding) / (bottom - top),
  );
  const left = (plot.width - cell * (east - west)) / 2;
  const upper = (plot.height - cell * (bottom - top)) / 2;
  const x = value => left + cell * (value - west);
  const y = value => upper + cell * (value - top);
  return { west, east, top, bottom, x, y };
}

function drawGrid(context, grid) {
  const { west, east, top, bottom, x, y } = grid;
  context.fillStyle = colors.background;
  context.fillRect(0, 0, plot.width, plot.height);
  context.lineWidth = 1;
  for (let column = west; column <= east; column++) {
    context.beginPath();
    context.strokeStyle = column === 0 ? colors.axis : colors.grid;
    context.moveTo(x(column), y(top));
    context.lineTo(x(column), y(bottom));
    context.stroke();
  }
  for (let row = top; row <= bottom; row++) {
    context.beginPath();
    context.strokeStyle = row === 0 ? colors.axis : colors.grid;
    context.moveTo(x(west), y(row));
    context.lineTo(x(east), y(row));
    context.stroke();
  }
}

function drawRoute(context, stops, { x, y }) {
  const [start, ...rest] = stops;
  context.beginPath();
  context.moveTo(x(start.x), y(start.y));
  let from = start;
  for (const to of rest) {
    // Pick one length-preserving grid path for each pair of waypoints.
    context.lineTo(x(to.x), y(from.y));
    context.lineTo(x(to.x), y(to.y));
    from = to;
  }
  context.lineWidth = 3.5;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = colors.route;
  context.stroke();
}

function drawMarkers(context, scene, stops, { x, y }) {
  const order = new Map(stops.slice(1, -1).map((stop, index) => [stop, index + 1]));
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "700 16px system-ui, sans-serif";
  for (const sample of scene.samples) {
    const number = order.get(sample);
    const px = x(sample.x);
    const py = y(sample.y);
    context.beginPath();
    context.arc(px, py, number ? 11 : 5.5, 0, Math.PI * 2);
    context.fillStyle = number ? colors.visited : colors.background;
    context.strokeStyle = number ? colors.background : colors.unvisited;
    context.lineWidth = number ? 2 : 1.8;
    context.fill();
    context.stroke();
    if (number) {
      context.fillStyle = colors.ink;
      context.fillText(String(number), px, py + 1);
    }
  }
  const bx = x(scene.base.x);
  const by = y(scene.base.y);
  context.fillStyle = colors.base;
  context.strokeStyle = colors.background;
  context.lineWidth = 2;
  context.fillRect(bx - 8, by - 8, 16, 16);
  context.strokeRect(bx - 8, by - 8, 16, 16);
}

function legendItem(label, marker) {
  const item = make("li");
  const symbol = make("span", undefined, "route-map-symbol");
  symbol.dataset.marker = marker;
  symbol.setAttribute("aria-hidden", "true");
  item.append(symbol, label);
  return item;
}

function legCost(from, to) {
  return Math.abs(to.x - from.x) + Math.abs(to.y - from.y);
}

function energyDetails(stops, energy, label) {
  const disclosure = make("details", undefined, "route-hop-details");
  const summary = make("summary", "查看分段电量");
  summary.setAttribute("aria-label", "查看分段电量 · " + label);
  const hops = make("ol");
  let remaining = energy;
  for (const [index, to] of stops.slice(1).entries()) {
    const from = stops[index];
    const cost = legCost(from, to);
    remaining -= cost;
    const hop = make("li");
    const readings = make("span", undefined, "route-hop-readings");
    readings.append(make("span", `耗电 ${cost}`), make("span", `余 ${remaining}`), make("span", `+${to.value} 分`));
    hop.append(make("span", from.name + " → " + to.name), readings);
    hops.append(hop);
  }
  disclosure.append(summary, hops);
  return disclosure;
}

export function renderRouteMap(scenario, plan, label) {
  const sites = [scenario.base, ...scenario.samples];
  const byName = new Map(sites.map(site => [site.name, site]));
  const stops = plan.path.map(name => byName.get(name));
  const figure = make("figure", undefined, "route-map");
  const canvas = make("canvas");
  canvas.setAttribute("aria-hidden", "true");
  // HiDPI buffer scales down to the space allotted by the result card.
  canvas.width = 2 * plot.width;
  canvas.height = 2 * plot.height;
  const context = canvas.getContext("2d", { alpha: false });
  if (context) {
    context.scale(2, 2);
    const grid = projection(sites);
    drawGrid(context, grid);
    drawRoute(context, stops, grid);
    drawMarkers(context, scenario, stops, grid);
    figure.append(canvas);
  }
  const caption = make("figcaption");
  const legend = make("ul", undefined, "route-map-legend");
  legend.setAttribute("role", "list");
  legend.append(legendItem("基地", "base"), legendItem("采样顺序", "visited"), legendItem("未采样", "unvisited"));
  caption.append(legend, make("p", "每段按先横后纵绘制，每格耗电 1 点。"), energyDetails(stops, scenario.energy, label));
  figure.append(caption);
  return figure;
}
