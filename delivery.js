"use strict";
// Campus planner, delivery maps and runner tracking.

// CampusMap
function Grounds() {
  return jsxs("g", {
    "aria-hidden": "true",
    children: [jsx("rect", {
      width: "420",
      height: "345",
      fill: "#e2efd7"
    }), jsx("path", {
      fill: "#acdcef",
      d: "M0 0H18L16 118Q19 167 29 185L19 250L31 345H0Z"
    }), jsx("path", {
      d: "M23 321H430",
      stroke: "#c5c6bc",
      strokeWidth: "30"
    }), jsx("path", {
      d: "M23 321H430",
      stroke: "white",
      strokeWidth: "2",
      strokeDasharray: "10 8"
    }), jsx("rect", {
      x: "29",
      y: "12",
      width: "362",
      height: "154",
      rx: "10",
      fill: "#c5c6b5"
    }), jsx("rect", {
      x: "29",
      y: "8",
      width: "362",
      height: "154",
      rx: "10",
      fill: "#fcfaf2",
      stroke: "#c9c3ae"
    }), [39, 162, 295].map((x, j) => jsx("g", {
      children: [18, 104].map(y => jsx("rect", {
        x: x,
        y: y,
        width: j === 1 ? 96 : 85,
        height: "49",
        rx: "5",
        fill: "#ecdfc8",
        stroke: "#dfceb2"
      }, y))
    }, x)), jsx("path", {
      d: "M82 47V129M82 91H344M210 46V129M344 47V129",
      stroke: "#fff",
      strokeWidth: "17",
      fill: "none"
    }), jsx("path", {
      d: "M210 157V180H357V307M210 180H47V298H357M192 180V215",
      stroke: "#fffaf0",
      strokeWidth: "13",
      fill: "none",
      strokeLinejoin: "round"
    }), jsx("rect", {
      x: "70",
      y: "202",
      width: "244",
      height: "86",
      fill: "#82bd78",
      rx: "5"
    }), Array.from({
      length: 6
    }, (_, i) => jsx("rect", {
      x: 73 + i * 40,
      y: "204",
      width: "20",
      height: "82",
      fill: "#76b46c"
    }, i)), jsxs("g", {
      stroke: "white",
      fill: "none",
      opacity: ".9",
      children: [jsx("rect", {
        x: "77",
        y: "208",
        width: "230",
        height: "74"
      }), jsx("circle", {
        cx: "192",
        cy: "245",
        r: "17"
      }), jsx("path", {
        d: "M192 208V282M77 222H103V268H77M307 222H281V268H307"
      })]
    }), [[41, 186], [58, 190], [46, 221], [47, 273], [336, 211], [337, 248], [336, 280], [385, 187], [388, 230], [383, 275], [404, 208], [399, 254], [145, 174], [271, 172], [405, 68], [404, 118]].map(([x, y]) => jsxs("g", {
      children: [jsx("circle", {
        cx: x + 2,
        cy: y + 3,
        r: "9",
        fill: "#478753"
      }), jsx("circle", {
        cx: x,
        cy: y,
        r: "8",
        fill: "#67a566"
      }), jsx("circle", {
        cx: x - 2,
        cy: y - 2,
        r: "4",
        fill: "#8fc77b"
      })]
    }, x + "-" + y)), jsxs("g", {
      fill: "#5b655d",
      fontSize: "11",
      fontWeight: "800",
      textAnchor: "middle",
      children: [jsx("text", {
        x: "125",
        y: "335",
        children: "CAMPUS APPROACH"
      }), jsx("text", {
        x: "192",
        y: "269",
        fill: "#224e32",
        children: "FOOTBALL FIELD"
      }), jsx("text", {
        x: "146",
        y: "144",
        fill: "#bc4e00",
        children: "UIU"
      })]
    })]
  });
}
function MapView({
  from,
  to,
  order,
  onSelect
}) {
  const route = useMemo(() => routeFor(from, to), [from, to]);
  const [now, tick] = useState(Date.now),
    [preview, setPreview] = useState(null);
  const [focus, inspect] = useState(null);
  const start = order?.history.find(([s]) => s === "On the Way")?.[1];
  const active = order?.status === "On the Way" && !!start;
  const duration = Math.max(1, route.seconds) * 1000;
  const elapsed = preview ? preview.offset + (preview.since ? now - preview.since : 0) : 0;
  const progress = preview ? Math.min(1, elapsed / 12000) : order?.status === "Delivered" ? 1 : active ? Math.min(1, (now - start) / duration) : 0;
  useEffect(() => {
    if (!route.seconds || progress >= 1 || !(preview ? preview.since : active)) return;
    const handle = setInterval(() => tick(Date.now()), preview ? 40 : 160);
    return () => clearInterval(handle);
  }, [active, preview, progress >= 1, route]);
  function play() {
    let t = Date.now();
    tick(t);
    setPreview({
      since: t,
      offset: progress >= 1 ? 0 : elapsed
    });
  }
  function choose(name) {
    if (onSelect) onSelect(name);else inspect(name);
  }
  const [x, y] = routePosition(route.points, progress);
  const remaining = Math.ceil((1 - progress) * route.seconds);
  const hint = preview ? progress >= 1 ? "Preview complete" : preview.since ? "12-second preview" : "Preview paused" : active ? remaining ? "About " + minutes(remaining) + " left" : "At destination · awaiting handoff" : order?.status === "Delivered" ? "Handed over" : minutes(route.seconds) + (route.seconds ? " walk" : "");
  return jsxs("div", {
    className: "campus",
    children: [jsxs("div", {
      className: "line",
      children: [jsxs("strong", {
        children: [jsx(Footprints, {
          size: 17
        }), " ", preview ? "Route preview" : active ? "Runner en route" : "Campus route"]
      }), jsx("b", {
        children: hint
      })]
    }), jsxs("svg", {
      viewBox: "0 0 420 345",
      "aria-label": "Illustrated UIU campus with selectable landmarks",
      children: [jsx(Grounds, {}), jsx("polyline", {
        points: route.points.join(" "),
        fill: "none",
        stroke: "white",
        strokeWidth: "10",
        strokeLinejoin: "round"
      }), jsx("polyline", {
        points: route.points.join(" "),
        fill: "none",
        stroke: "#f47616",
        strokeWidth: "5",
        strokeDasharray: "6 5",
        strokeLinecap: "round"
      }), jsx("polyline", {
        points: route.points.join(" "),
        pathLength: "100",
        strokeDasharray: progress * 100 + " 101",
        strokeWidth: "5",
        fill: "none",
        stroke: "#974001",
        strokeLinejoin: "round"
      }), Object.entries(places).map(([name, [cx, cy, label]]) => {
        let color = name === to ? "#10694c" : name === from ? "#b74700" : "#383d40";
        let ty = cy === 47 ? cy - 14 : cy + 16,
          w = label.length * 7.4 + 14;
        return jsxs("g", {
          role: "button",
          tabIndex: "0",
          "aria-label": name,
          onClick: () => choose(name),
          onKeyDown: e => {
            if (["Enter", " "].includes(e.key)) {
              e.preventDefault();
              choose(name);
            }
          },
          className: "mapPin",
          children: [jsx("circle", {
            cx: cx,
            cy: cy,
            r: "9",
            stroke: "white",
            strokeWidth: "3",
            fill: color
          }), jsx("rect", {
            x: cx - w / 2,
            y: ty - 10,
            rx: "6",
            width: w,
            height: "20",
            fill: color
          }), jsx("text", {
            x: cx,
            y: ty + 4,
            fontSize: "12",
            fontWeight: "700",
            textAnchor: "middle",
            fill: "white",
            children: label
          })]
        }, name);
      }), (preview || active || order?.assigned) && jsxs("g", {
        transform: "translate(" + x + " " + y + ")",
        pointerEvents: "none",
        children: [jsx("circle", {
          r: "17",
          fill: "#ff8b24",
          opacity: ".26"
        }), jsx("circle", {
          r: "12",
          fill: "#ff7900",
          stroke: "white",
          strokeWidth: "2"
        }), jsxs("g", {
          stroke: "#40250c",
          strokeWidth: "2.2",
          strokeLinecap: "round",
          fill: "none",
          children: [jsx("circle", {
            cx: "2",
            cy: "-6",
            r: "1.4",
            fill: "#40250c"
          }), jsx("path", {
            d: "M-6 -1L0 -3L5 0L7 -2M0 -3L-2 2L3 4L4 8M-2 2L-7 6"
          })]
        })]
      })]
    }), jsxs("div", {
      className: "journey",
      children: [jsx("span", {
        children: from
      }), " \u2192 ", jsx("span", {
        children: order?.destination || to
      })]
    }), focus && jsxs("small", {
      children: [focus, " \xB7", " ", route.stops.includes(focus) ? "On this route" : "Outside this route"]
    }), route.seconds > 0 && jsxs(Fragment, {
      children: [jsxs("div", {
        className: "line",
        children: [jsxs("button", {
          className: "link",
          onClick: preview?.since && progress < 1 ? () => setPreview({
            offset: elapsed,
            since: 0
          }) : play,
          children: [preview?.since && progress < 1 ? jsx(Pause, {
            size: 16
          }) : progress >= 1 ? jsx(RotateCcw, {
            size: 16
          }) : jsx(Play, {
            size: 16
          }), preview?.since && progress < 1 ? "Pause" : progress >= 1 ? "Replay route" : preview ? "Resume" : "Preview walk"]
        }), preview && jsx("button", {
          className: "link",
          onClick: () => {
            tick(Date.now());
            setPreview(null);
          },
          children: "Exit preview"
        })]
      }), preview && jsx("input", {
        "aria-label": "Scrub route",
        type: "range",
        min: "0",
        max: "12000",
        value: Math.round(progress * 12000),
        onChange: e => setPreview({
          offset: +e.target.value,
          since: 0
        })
      })]
    }), jsx("small", {
      children: "Simulated position \xB7 Approximate paths and walking times"
    })]
  });
}
function CampusPlanner() {
  let {
    location,
    setLocation,
    modal
  } = useApp();
  const [to, dest] = useState(location),
    [from, origin] = useState("Cafeteria");
  return jsxs(Sheet, {
    title: "UIU campus map",
    children: [jsxs("div", {
      className: "mapFields",
      children: [jsx(Field, {
        label: "Start",
        options: zones,
        value: from,
        onChange: e => origin(e.target.value)
      }), jsx(Field, {
        label: "Deliver to",
        options: zones,
        value: to,
        onChange: e => dest(e.target.value)
      })]
    }), jsx(MapView, {
      from: from,
      to: to,
      onSelect: dest
    }, from + to), jsxs(Btn, {
      onClick: () => {
        setLocation(to);
        modal(null);
      },
      children: [jsx(MapPinned, {
        size: 19
      }), "Deliver to ", to]
    })]
  });
}
function OrderMap({
  order
}) {
  const {
    db
  } = useApp();
  if (order.km && !order.pickup) return jsxs("p", {
    children: [order.origin, " \u2192 Main Entrance", order.destination !== "Main Entrance" ? " → " + order.destination : "", " ", "\xB7 ~", order.km, " km to UIU"]
  });
  const from = zoneFor(order.origin || db.shops[order.shop].location),
    to = zoneFor(order.destination);
  return jsx(MapView, {
    from: from,
    to: to,
    order: order
  }, order.id + order.status);
}
// DeliveryMap
const road = "M-80 26 L205 -3 340 3 690 -29 M80 -75L87 94 111 230 138 455 M-100 158L94 143 M-40 361 L127 340 M-90 278L114 246H488 M485 -40L480 176 488 254 497 460 M612 -90L630 99 708 190 M545 145L734 127 M550 310L737 283 M592 296L622 520 M126 445L495 445 731 436 M-100 466L142 445";
const sideStreets = "M-30 58L80 50 M27 50L42 151 M24 259L54 453 M-54 406L133 388 M87 100H480 M126 100 V246 M250 190V246 M300 246V393 M162 302V393 M438 302V393 M162 348H438 M126 279H487 M407 99V246 M438 101L438 247 M555 236L749 215 M575 0L580 140 M635 144L665 285 M539 375L724 360 M-32 318L129 291";
const BaseMap = memo(function BaseMap() {
  return jsxs("g", {
    "aria-hidden": "true",
    children: [jsx("rect", {
      x: "-600",
      y: "-400",
      width: "1800",
      height: "1400",
      fill: "var(--ground)"
    }), jsx("g", {
      fill: "var(--block)",
      children: Array.from({
        length: 18
      }, (_, row) => Array.from({
        length: 22
      }, (_, col) => {
        const x = col * 55 - 300,
          y = row * 43 - 160;
        if (x > 42 && x < 550 && y > -10 && y < 450) return null;
        return jsx("rect", {
          x: x,
          y: y,
          width: col % 3 === 0 ? 44 : 36,
          height: row % 2 ? 29 : 32,
          rx: "3",
          transform: "rotate(-7 " + x + " " + y + ")"
        }, col);
      }))
    }), jsx("path", {
      d: "M518 -220 Q494 10 527 136T524 333Q497 413 563 550 L592 552Q522 415 553 339T555 136Q525 26 556 -220",
      fill: "var(--water)"
    }), jsx("path", {
      d: "M107 48L467 27L473 253H133Z",
      fill: "var(--park)"
    }), jsxs("g", {
      fill: "var(--building)",
      children: [[147, 223, 316, 390].map(x => jsxs("g", {
        children: [jsx("rect", {
          x: x,
          y: "290",
          width: "66",
          height: "119",
          rx: "6"
        }), jsx("rect", {
          x: x + 7,
          y: "296",
          width: "52",
          height: "107",
          rx: "4",
          fill: "var(--roof)"
        })]
      }, x)), jsx("path", {
        d: "M362 66h90v20h-90zM157 62h71v19h-71zM416 138h48v22h-48zM416 187h48v29h-48z"
      })]
    }), jsxs("g", {
      fill: "none",
      strokeWidth: "18",
      stroke: "var(--street)",
      strokeLinejoin: "round",
      children: [jsx("path", {
        d: road
      }), jsx("path", {
        d: sideStreets,
        strokeWidth: "9"
      })]
    }), jsx("path", {
      d: "M-100 42L760 -25",
      stroke: "var(--street)",
      strokeWidth: "31"
    }), jsx("path", {
      d: "M-100 42L760 -25",
      stroke: "var(--ground)",
      strokeWidth: "2"
    }), jsxs("g", {
      transform: "translate(162 120)",
      children: [jsx("rect", {
        width: "217",
        height: "105",
        rx: "6",
        fill: "var(--grass)"
      }), [0, 1, 2, 3, 4].map(i => jsx("rect", {
        x: 10 + i * 41,
        y: "7",
        width: "20",
        height: "91",
        fill: "white",
        opacity: ".09"
      }, i)), jsxs("g", {
        fill: "none",
        stroke: "white",
        strokeWidth: "1.8",
        opacity: ".75",
        children: [jsx("rect", {
          x: "10",
          y: "8",
          width: "197",
          height: "89"
        }), jsx("circle", {
          cx: "108",
          cy: "52",
          r: "17"
        }), jsx("path", {
          d: "M108 8V97M10 27H37V78H10M207 27H180V78H207M10 42H20V63H10M207 42H197V63H207"
        })]
      })]
    }), [[141, 122, 5, 0, 21], [392, 114, 6, 0, 22], [454, 118, 6, 0, 22], [152, 264, 14, 23, 0], [156, 425, 13, 24, 0], [147, 88, 8, 25, 0], [509, 28, 8, 2, 21], [55, 188, 4, 4, 19], [594, 219, 6, 15, -1]].map(([x, y, n, dx, dy], j) => jsx("g", {
      children: Array.from({
        length: n
      }, (_, i) => jsxs("g", {
        transform: "translate(" + (x + i * dx) + " " + (y + i * dy) + ")",
        children: [jsx("circle", {
          r: 6 + i % 3,
          cx: 1,
          cy: 3,
          fill: "var(--leaf)",
          opacity: ".3"
        }), jsx("circle", {
          r: 6 + i % 3,
          fill: "var(--leaf)"
        }), jsx("circle", {
          r: "4",
          cx: "-2",
          cy: "-2",
          fill: "white",
          opacity: ".19"
        })]
      }, i))
    }, j)), jsxs("g", {
      textAnchor: "middle",
      fontWeight: "700",
      fontSize: "16",
      fill: "var(--landmark)",
      children: [jsx("text", {
        x: "281",
        y: "163",
        fill: "var(--fieldLabel)",
        fontSize: "18",
        children: "UIU Field"
      }), jsx("text", {
        x: "300",
        y: "58",
        fontSize: "17",
        children: "Madani Avenue"
      }), jsx("text", {
        x: "540",
        y: "183",
        transform: "rotate(81 540 183)",
        fontWeight: "600",
        children: "Canal"
      })]
    })]
  });
});
function Pin({
  point,
  pickup
}) {
  const Icon = pickup ? Store : MapPin;
  return jsxs("g", {
    transform: "translate(" + point.join(" ") + ")",
    className: "dPin",
    children: [jsx("circle", {
      r: "7",
      cy: "1",
      fill: "#422715",
      opacity: ".17"
    }), jsx("path", {
      d: "M0 0C-3 -5 -22 -22 -22 -35 A22 22 0 1 1 22 -35 C22 -22 3 -5 0 0",
      fill: pickup ? "#292520" : "#eb6100",
      stroke: "#fff",
      strokeWidth: "3"
    }), jsx(Icon, {
      color: "white",
      size: "23",
      x: "-11.5",
      y: "-46",
      strokeWidth: "2.4"
    })]
  });
}
function Scooter({
  point,
  left
}) {
  return jsxs("g", {
    transform: "translate(" + point.join(" ") + ")",
    children: [jsx("circle", {
      className: "trackerHalo",
      r: "38",
      fill: "#ff781a",
      opacity: ".24"
    }), jsx("circle", {
      className: "dPin",
      r: "27",
      fill: "white",
      stroke: "#ff7219",
      strokeWidth: "2.6"
    }), jsxs("g", {
      transform: left ? "scale(-1 1)" : "",
      stroke: "#322519",
      strokeWidth: "1.6",
      strokeLinejoin: "round",
      strokeLinecap: "round",
      children: [jsx("circle", {
        cx: "-12",
        cy: "11",
        r: "5",
        fill: "#302a29"
      }), jsx("circle", {
        cx: "14",
        cy: "11",
        r: "5",
        fill: "#302a29"
      }), jsx("circle", {
        cx: "-12",
        cy: "11",
        r: "2",
        fill: "#fff"
      }), jsx("circle", {
        cx: "14",
        cy: "11",
        r: "2",
        fill: "#fff"
      }), jsx("path", {
        d: "M-20 8Q-18 0 -11 0H-3L1 6H6L10 -5L14 -4L14 2Q20 3 20 8H10L6 11H-3L-6 8Z",
        fill: "#ff7609"
      }), jsx("path", {
        d: "M-10 0L1 0L6 2L4 7H0L2 4L-6 3Z",
        fill: "#313542"
      }), jsx("path", {
        d: "M-10 -1L-7 -10Q-4 -13 0 -11L5 -6H10V-4H3L-2 -7L-3 -1Z",
        fill: "#f85d05"
      }), jsx("rect", {
        x: "-19",
        y: "-11",
        width: "10",
        height: "10",
        rx: "2",
        fill: "#ff9227"
      }), jsx("path", {
        d: "M-1 -16H4V-11L1 -9L-3 -13",
        fill: "#ffcf92"
      }), jsx("path", {
        d: "M-6 -13A5.7 5.7 0 1 1 5 -16L0 -15L-1 -12Z",
        fill: "#ff7614"
      }), jsx("path", {
        d: "M-17 -7H-13M12 -3L15 -3",
        stroke: "#fff"
      })]
    })]
  });
}
function IllustratedRoute({
  route,
  state,
  assigned
}) {
  const ref = useRef(null),
    [ratio, setRatio] = useState(1.3),
    [focus, setFocus] = useState(false);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const {
        width,
        height
      } = entry.contentRect;
      if (width && height) setRatio(width / height);
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const {
    progress,
    from,
    to,
    point,
    done
  } = state;
  const show = assigned && !done && route.seconds > 0;
  const pointTo = routePosition(route.points, Math.min(1, progress + 0.032));
  const w = Math.max(focus ? 240 : 530, (focus ? 228 : 466) * ratio),
    h = w / ratio;
  const [x, y] = focus ? point : [300, 221];
  const line = route.points.join(" ");
  return jsxs("div", {
    className: "dDrawing",
    ref: ref,
    children: [jsxs("svg", {
      viewBox: [x - w / 2, y - h / 2, w, h].join(" "),
      role: "img",
      "aria-label": "Estimated campus route from " + route.stops[0] + " to " + route.at,
      children: [jsx(BaseMap, {}), route.street && jsxs("g", {
        children: [jsx("rect", {
          x: "218",
          y: "8",
          width: "164",
          height: "30",
          rx: "15",
          fill: "#fff3df"
        }), jsx("text", {
          x: "300",
          y: "28",
          textAnchor: "middle",
          fontSize: "14",
          fontWeight: "700",
          fill: "#873800",
          children: "Off campus \xB7 est."
        })]
      }), route.seconds > 0 && jsxs("g", {
        fill: "none",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [jsx("polyline", {
          points: line,
          stroke: "#fffdf9",
          strokeWidth: "12"
        }), jsx("polyline", {
          points: line,
          stroke: "#ed660b",
          strokeWidth: "6.5",
          strokeDasharray: "6 10"
        }), jsx("polyline", {
          points: line,
          pathLength: "100",
          stroke: "#dc5200",
          strokeWidth: "6.5",
          strokeDasharray: progress * 100 + " 101"
        })]
      }), route.seconds > 0 && (!show || progress > 0.065) && jsx(Pin, {
        point: from,
        pickup: true
      }), (!show || progress < 0.93) && jsx(Pin, {
        point: to
      }), show && jsx(Scooter, {
        point: point,
        left: pointTo[0] <= point[0]
      })]
    }), jsx("button", {
      className: "mapFocus",
      "aria-label": focus ? "Show full route" : "Zoom to position",
      title: focus ? "Show full route" : "Zoom to position",
      onClick: () => setFocus(!focus),
      children: focus ? jsx(Maximize2, {
        size: 19
      }) : jsx(LocateFixed, {
        size: 21
      })
    }), jsx("div", {
      className: "mapLegend",
      children: "UIU \xB7 Estimated route"
    })]
  });
}
function GoogleView({
  state,
  assigned,
  online,
  mode,
  choose,
  fast
}) {
  const canFollow = assigned && !state.done;
  const interval = fast ? 5 : 15;
  const [version, refresh] = useState(0);
  const [pin, setPin] = useState(state.gpsPoint);
  const current = useRef(state.gpsPoint);
  current.current = state.gpsPoint;
  const target = mode === "Google" || mode === "Runner" ? canFollow ? "Runner" : "Drop-off" : mode;
  // Only refresh when the runner pin is selected. Drop-off and pickup stay
  // stationary, so panning and zooming on those views are never interrupted.
  useEffect(() => {
    if (target !== "Runner" || !online) return;
    const sync = () => {
      if (!document.hidden) setPin(current.current);
    };
    sync();
    const timer = setInterval(sync, interval * 1000);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [target, online, version, state.riding, interval, state.progress === 1]);
  if (!online) return jsxs("div", {
    className: "mapOffline",
    children: [jsx(WifiOff, {}), jsx("b", {
      children: "Google Maps is offline"
    }), jsx("span", {
      children: "Reconnect to reload this map."
    })]
  });
  const coords = target === "Runner" ? pin : target === "Pickup" ? state.gpsFrom : mapPoint(state.to);
  const links = mapsLinks(coords, mapPoint(state.to));
  return jsxs("div", {
    className: "dGoogle",
    children: [jsxs("div", {
      className: "dTargets",
      children: [["Pickup", ...(canFollow ? ["Runner"] : []), "Drop-off"].map(name => jsx("button", {
        onClick: () => choose(name),
        "aria-pressed": target === name,
        children: name
      }, name)), jsx("button", {
        "aria-label": "Refresh Google map",
        onClick: () => refresh(x => x + 1),
        children: jsx(RefreshCw, {
          size: 16
        })
      })]
    }), jsx("iframe", {
      title: "Google Maps · " + target,
      src: links.frame,
      referrerPolicy: "strict-origin-when-cross-origin",
      allowFullScreen: true
    }, version), jsxs("div", {
      className: "pinNote",
      children: [jsx("span", {
        children: target === "Runner" ? "Estimated pin · " + interval + "s updates" : "Approximate campus pin"
      }), jsxs("a", {
        href: links.open,
        target: "_blank",
        rel: "noopener noreferrer",
        children: ["Open map ", jsx(ExternalLink, {
          size: 14
        })]
      })]
    })]
  });
}

// DeliveryTracker
function useConnection() {
  const [online, update] = useState(() => navigator.onLine);
  useEffect(() => {
    const sync = () => update(navigator.onLine);
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);
  return online;
}
function useClock(online, start) {
  const [now, tick] = useState(Date.now);
  const reduced = useReducedMotion();
  const runningDemo = start !== null && now - start < 23000;
  useEffect(() => {
    if (!online) return;
    const update = () => {
      if (!document.hidden) tick(Date.now());
    };
    update();
    const timer = setInterval(update, reduced ? 1700 : runningDemo ? 60 : 220);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, [online, reduced, runningDemo]);
  return now;
}
const stages = [["Placed", PackageCheck], ["Preparing", ChefHat], ["En route", Bike], ["Delivered", CircleCheck]];
function Timeline({
  stage
}) {
  return jsx("ol", {
    className: "dSteps",
    "aria-label": "Delivery progress",
    children: stages.map(([label, Icon], i) => jsxs("li", {
      className: i < stage ? "reached" : i === stage ? "current" : "",
      "aria-current": i === stage ? "step" : undefined,
      children: [jsx("span", {
        children: jsx(Icon, {
          size: 20,
          strokeWidth: 2.15
        })
      }), label]
    }, label))
  });
}
function DemoChat({
  order,
  shopName
}) {
  const [messages, set] = useState([]),
    [text, type] = useState("");
  const to = order.assigned || shopName;
  function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    set(old => [...old, text.trim(), order.assigned ? "Got it! I’ll meet you at " + order.destination + "." : "Thanks! We’ll update you when it’s ready."]);
    type("");
  }
  return jsxs(Sheet, {
    title: "Chat with " + to,
    children: [jsxs("small", {
      children: ["Demo conversation \xB7 ", order.id]
    }), jsxs("div", {
      className: "sampleThread",
      role: "log",
      ref: node => {
        if (node) node.scrollTop = node.scrollHeight;
      },
      children: [jsx("p", {
        className: "bubble",
        children: order.assigned ? "Hi! I’ll message when I reach " + order.destination + "." : "Your food is being prepared."
      }), messages.map((m, i) => jsx("p", {
        className: i % 2 ? "bubble" : "mine",
        children: m
      }, i))]
    }), jsxs("form", {
      className: "flex",
      onSubmit: send,
      children: [jsx("input", {
        "aria-label": "Your message",
        value: text,
        maxLength: 240,
        onChange: e => type(e.target.value),
        placeholder: "Write a message"
      }), jsx(Btn, {
        "aria-label": "Send message",
        disabled: !text.trim(),
        children: jsx(Send, {
          size: 18
        })
      })]
    })]
  });
}
function PreviewReceipt({
  order,
  shopName
}) {
  return jsxs(Sheet, {
    title: "Order " + order.id,
    children: [jsxs("strong", {
      children: [shopName, " \xB7 Demo order"]
    }), jsxs("div", {
      className: "line",
      children: [jsxs("span", {
        children: ["1 \xD7 ", order.items[0].name]
      }), jsxs("b", {
        children: ["\u09F3", order.items[0].price]
      })]
    }), jsxs("div", {
      className: "line",
      children: [jsx("span", {
        children: "Campus delivery"
      }), jsxs("b", {
        children: ["\u09F3", order.fee]
      })]
    }), jsxs("div", {
      className: "line",
      children: [jsx("strong", {
        children: "Total"
      }), jsxs("strong", {
        children: ["\u09F3", order.total]
      })]
    }), jsx("small", {
      children: "For classroom preview only. No payment or dispatch."
    })]
  });
}
function Summary({
  order,
  state,
  online,
  shopName,
  openMap,
  preview
}) {
  const {
    role,
    modal,
    db
  } = useApp();
  const {
    stage,
    arrival,
    remaining,
    status,
    done,
    progress
  } = state;
  const assigned = order.assigned;
  const isRunner = role === assigned && !order.demo;
  const isShop = role === owner && !order.demo;
  const contact = isRunner || isShop ? order.name : assigned?.replace(/^Runner · /, "") || shopName;
  const tag = isRunner || isShop ? "Ordering student" : assigned ? "Delivery runner" : "Kitchen";
  const recipient = isRunner || isShop ? student : assigned || owner;
  const hint = !online && !done ? "Updates paused" : done ? "Delivered at " + clock(arrival) : remaining ? "Arriving in " + (remaining === 1 ? "1 minute" : remaining + " minutes") : state.riding ? "At the drop-off" : "Waiting for an update";
  const desc = done ? "Handoff complete" : !online ? "Reconnect for a fresh ETA" : remaining ? "Estimated arrival " + clock(arrival) : state.riding ? "Waiting for confirmation" : "The kitchen will update your order";
  const message = () => order.demo ? modal({
    demoChat: order.id
  }) : modal({
    chat: order.id,
    recipient
  });
  const details = () => order.demo ? modal({
    demoReceipt: order.id
  }) : modal({
    order: order.id
  });
  return jsxs("section", {
    className: "dSummary",
    "aria-label": "Delivery details",
    children: [jsxs("div", {
      className: "dHeading",
      children: [jsxs("div", {
        className: "dStatus",
        role: "status",
        children: [done ? jsx(CircleCheck, {
          size: 18
        }) : jsx("span", {}), status]
      }), jsx("h2", {
        children: hint
      }), jsxs("p", {
        children: [jsx(Clock3, {
          size: 15
        }), desc]
      })]
    }), jsx(Timeline, {
      stage: stage
    }), jsxs("div", {
      className: "dStops",
      children: [jsxs("button", {
        onClick: () => openMap("Pickup"),
        disabled: !online,
        children: [jsx(Store, {
          size: 19
        }), jsxs("span", {
          children: [jsx("small", {
            children: "Pickup"
          }), jsx("b", {
            children: shopName
          })]
        }), jsx(ChevronRight, {
          size: 17
        })]
      }), jsxs("button", {
        onClick: () => openMap("Drop-off"),
        disabled: !online,
        children: [jsx(MapPin, {
          size: 20
        }), jsxs("span", {
          children: [jsx("small", {
            children: "Deliver to"
          }), jsx("b", {
            children: order.destination
          })]
        }), jsx(ChevronRight, {
          size: 17
        })]
      })]
    }), jsxs("div", {
      className: "dCourier",
      children: [order.demo && assigned ? jsx("span", {
        className: "faceSample" + (order.shop === 6 ? " secondFace" : "")
      }) : assigned ? jsx("div", {
        className: "runnerLetter",
        children: contact.slice(0, 1)
      }) : jsx("img", {
        src: pic(order.items[0].image || db.shops[order.shop].image),
        alt: ""
      }), jsxs("div", {
        children: [jsx("strong", {
          children: contact
        }), jsx("small", {
          children: tag
        })]
      }), (order.demo || role !== admin) && !done && jsxs("button", {
        className: "dChat",
        "aria-label": "Message " + contact,
        onClick: message,
        children: [jsx(MessageCircle, {
          size: 20
        }), jsx("span", {
          children: "Chat"
        })]
      })]
    }), jsxs("div", {
      className: "dLower",
      children: [jsxs("button", {
        onClick: details,
        children: [jsx(ReceiptText, {
          size: 17
        }), "Order details"]
      }), order.demo ? jsx("button", {
        onClick: preview,
        disabled: !online,
        children: done || progress >= 1 ? jsxs(Fragment, {
          children: [jsx(RotateCcw, {
            size: 16
          }), "Replay trip"]
        }) : jsxs(Fragment, {
          children: [jsx(Play, {
            size: 16
          }), order.playingDemo ? "Restart demo" : "Quick demo"]
        })
      }) : jsxs("button", {
        onClick: () => openMap("Drop-off"),
        disabled: !online,
        children: [jsx(MapPin, {
          size: 16
        }), "View pin"]
      })]
    })]
  });
}
function Journey({
  trip,
  online,
  shopName,
  view,
  setView
}) {
  const {
    db,
    panel
  } = useApp();
  const [start, setStart] = useState(null);
  const now = useClock(online, start);
  const route = useMemo(() => tripFor(trip, db.shops), [trip, db.shops]);
  const {
    order
  } = playback(trip, start, now, route);
  const state = deliveryState(order, now, route);
  const google = view !== "Route";
  const link = mapsLinks(state.gpsPoint, mapPoint(state.to));
  return jsxs(Fragment, {
    children: [jsxs("div", {
      className: google ? "dGrid dGridGoogle" : "dGrid",
      children: [jsxs("div", {
        className: "dSurface",
        id: "tracking-map",
        children: [jsxs("div", {
          className: "dSwitcher",
          children: [jsxs("div", {
            role: "group",
            "aria-label": "Map view",
            children: [jsxs("button", {
              "aria-pressed": !google,
              onClick: () => setView("Route"),
              children: [jsx(Route, {
                size: 16
              }), trip.km ? "Route to UIU" : "Campus route"]
            }), jsxs("button", {
              "aria-pressed": google,
              onClick: () => setView("Google"),
              children: [jsx(MapIcon, {
                size: 16
              }), "Google Maps"]
            })]
          }), online && jsxs("a", {
            className: "dDirections",
            href: link.directions,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": "Walking directions in Google Maps",
            children: [jsx(Navigation, {
              size: 17
            }), jsx("span", {
              children: "Directions"
            })]
          })]
        }), google ? jsx(GoogleView, {
          mode: view,
          choose: setView,
          fast: start !== null && !state.done,
          state: state,
          online: online,
          assigned: order.assigned
        }, order.id) : jsx(IllustratedRoute, {
          route: route,
          state: state,
          assigned: order.assigned
        }, start)]
      }), jsx(Summary, {
        order: order,
        shopName: shopName,
        online: online,
        state: state,
        openMap: target => {
          setView(target);
          document.getElementById("tracking-map")?.scrollIntoView({
            block: "start",
            behavior: "instant"
          });
        },
        preview: () => {
          setStart(Date.now());
          setView("Route");
          window.scrollTo(0, 0);
        }
      })]
    }), jsx("p", {
      className: "dHint",
      role: "status",
      children: !online ? jsxs(Fragment, {
        children: [jsx(WifiOff, {
          size: 16
        }), " You\u2019re offline. Reconnect to resume map updates."]
      }) : order.demo ? jsxs(Fragment, {
        children: [start !== null && !state.done ? "Quick demo in progress" : "Sample orders", " ", "\xB7 Simulated runner and ETA"]
      }) : jsxs(Fragment, {
        children: [trip.km ? "~" + trip.km + " km to UIU · ৳" + trip.fee + " delivery" : "Estimated route", " ", "\xB7 Simulated runner position and ETA"]
      })
    }), panel?.demoChat === order.id && jsx(DemoChat, {
      order: order,
      shopName: shopName
    }), panel?.demoReceipt === order.id && jsx(PreviewReceipt, {
      order: order,
      shopName: shopName
    })]
  });
}
function DeliveryTracker({
  requested,
  mapFirst
}) {
  const {
    db,
    role,
    shop,
    go
  } = useApp();
  const online = useConnection();
  const [demos] = useState(() => demoDeliveries(Date.now()));
  const real = eligible(db.orders, role, shop);
  const [selected, select] = useState(requested || real[0]?.id || demos[0].id);
  const [view, setView] = useState(mapFirst ? "Google" : "Route");
  const rows = real.length ? real : demos;
  const order = rows.find(o => o.id === selected) || rows[0];
  const name = o => db.shops[o.shop]?.name || "Campus kitchen";
  const list = useRefForSelection(order.id);
  const stopped = role !== "Guest" && db.orders.find(o => o.id === selected && ["Rejected", "Cancelled"].includes(o.status));
  if (stopped) return jsxs("section", {
    className: "dTracker",
    children: [jsxs("h1", {
      children: ["Order ", stopped.id]
    }), jsxs("p", {
      children: [stopped.status, ". Delivery tracking has stopped."]
    }), jsx(Btn, {
      onClick: () => go("Orders"),
      children: "Back to orders"
    })]
  });
  return jsxs("section", {
    className: "dTracker",
    "aria-label": "Delivery tracker",
    children: [jsxs("div", {
      className: "dTitle",
      children: [jsx("button", {
        className: "dBack",
        onClick: () => go(role === "Guest" ? "Home" : "Orders"),
        "aria-label": role === "Guest" ? "Back to home" : "Back to orders",
        children: jsx(ArrowLeft, {
          size: 22
        })
      }), jsx("h1", {
        children: "Delivery tracker"
      }), jsxs("span", {
        className: "dLinkState" + (online ? "" : " offline"),
        children: [jsx("i", {}), online ? order.demo ? "Online demo" : "Online" : "Offline"]
      })]
    }), jsx("div", {
      className: "dRows",
      ref: list,
      role: "group",
      "aria-label": "Select a delivery",
      children: rows.map(o => jsxs("button", {
        "aria-pressed": order.id === o.id,
        onClick: () => {
          select(o.id);
          setView("Route");
        },
        children: [jsx("img", {
          alt: "",
          src: pic(o.items[0].image || db.shops[o.shop].image)
        }), jsxs("span", {
          children: [jsxs("small", {
            children: ["#", o.id]
          }), jsx("b", {
            children: name(o)
          })]
        })]
      }, o.id))
    }), jsx(Journey, {
      trip: order,
      online: online,
      shopName: name(order),
      view: view,
      setView: setView
    }, order.id)]
  });
}
function useRefForSelection(id) {
  const list = React.useRef(null);
  useEffect(() => {
    const box = list.current,
      active = box?.querySelector('[aria-pressed="true"]');
    if (active) box.scrollLeft += active.getBoundingClientRect().left - box.getBoundingClientRect().left - (box.clientWidth - active.clientWidth) / 2;
  }, [id]);
  return list;
}
