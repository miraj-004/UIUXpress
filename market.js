"use strict";
// Student marketplace, wallet and checkout.

// DeliveryFees
function DeliveryFees() {
  const {
    modal
  } = useApp();
  return jsxs("button", {
    type: "button",
    className: "deliveryFees",
    onClick: () => modal("fees"),
    children: [jsx(MapPin, {
      size: 18,
      "aria-hidden": "true"
    }), jsx("span", {
      children: "Free canteen delivery"
    }), jsx("span", {
      "aria-hidden": "true",
      children: "\xB7"
    }), jsx("b", {
      children: "Nearby from \u09F35"
    }), jsx(ArrowUpRight, {
      size: 18,
      "aria-hidden": "true"
    })]
  });
}
function FeeGuide() {
  const {
    db,
    browse
  } = useApp();
  const [km, set] = useState(0.8);
  return jsxs("div", {
    className: "fees",
    children: [jsx("h3", {
      children: "Free from campus canteens"
    }), jsx("p", {
      children: "Delivery from Khan\u2019s Kitchen, Olympia, Neptune, Toua\u2019s Kitchen and Brew Coffee is free. Student kitchens charge \u09F315. Pickup is always free."
    }), jsx("h3", {
      children: "Outside campus"
    }), jsx("p", {
      children: "\u09F35 per started kilometre to UIU, capped at \u09F325 per order. Distances and prices are demo estimates."
    }), jsxs("label", {
      children: ["Try a distance", jsxs("output", {
        children: [km.toFixed(1), " km \xB7 \u09F3", feeFor({
          km
        })]
      }), jsx("input", {
        "aria-label": "Try a delivery distance",
        type: "range",
        min: ".1",
        max: "8",
        step: ".1",
        value: km,
        onChange: e => set(+e.target.value)
      })]
    }), db.shops.filter(s => s.active && s.km).map(s => jsxs("button", {
      className: "line",
      onClick: () => browse({
        shop: s.id
      }),
      children: [jsxs("span", {
        children: [s.name, jsxs("small", {
          children: ["~", s.km, " km"]
        })]
      }), " ", jsxs("b", {
        children: ["\u09F3", feeFor(s), " ", jsx(ArrowUpRight, {
          size: 17
        })]
      })]
    }, s.id))]
  });
}
// Checkout
function Checkout() {
  const {
    db,
    change,
    go,
    modal,
    role,
    pickup,
    setPickup,
    location,
    setLocation,
    profile
  } = useApp();
  const [promo, setPromo] = useState(false),
    [room, setRoom] = useState("");
  let rows = db.cart.map(c => ({
    ...db.items.find(i => i.id === c.id),
    qty: c.qty
  }));
  if (!rows.length) return jsx(Page, {
    title: "Your cart",
    children: jsxs(Empty, {
      children: ["Your cart is empty.", jsx(Btn, {
        onClick: () => go("Menu"),
        children: "Explore food"
      })]
    })
  });
  const sub = rows.reduce((sum, i) => sum + i.qty * i.price, 0),
    shop = db.shops[rows[0].shop],
    fee = feeFor(shop, pickup),
    discount = promo && sub >= 100 ? 10 : 0;
  function adjust(id, n) {
    change(d => {
      let row = d.cart.find(i => i.id === id);
      row.qty += n;
      d.cart = d.cart.filter(c => c.qty > 0);
    });
  }
  function submit(e) {
    let info = values(e);
    if (role !== student) {
      modal("login");
      return;
    }
    if (info.slot !== "ASAP" && +info.slot < time()) return alert("Please select a future time");
    let id;
    if (change(d => {
      id = place(d, {
        ...info,
        pickup,
        promo,
        destination: pickup ? d.shops[rows[0].shop].location : location + (location === "Classroom" ? " " + room : "")
      });
    })) {
      go("Orders");
      modal({
        order: id
      });
    }
  }
  return jsx(Page, {
    title: "Your cart",
    children: jsxs("form", {
      className: "columns",
      onSubmit: submit,
      children: [jsxs("article", {
        className: "panel",
        children: [jsxs("div", {
          className: "line",
          children: [jsx("h2", {
            children: db.shops[rows[0].shop].name
          }), jsx("button", {
            type: "button",
            className: "link",
            onClick: () => change(d => d.cart = []),
            children: "Clear cart"
          })]
        }), rows.map(i => jsxs("div", {
          className: "line row",
          children: [jsx(Photo, {
            id: i.image
          }), jsxs("div", {
            className: "grow",
            children: [i.name, jsx("br", {}), jsxs("b", {
              children: ["\u09F3", i.price * i.qty]
            })]
          }), jsx("button", {
            className: "round",
            type: "button",
            onClick: () => adjust(i.id, -1),
            children: "\u2212"
          }), i.qty, jsx("button", {
            className: "round",
            disabled: i.qty >= i.stock,
            type: "button",
            onClick: () => adjust(i.id, 1),
            children: "+"
          })]
        }, i.id)), jsx("button", {
          className: "link",
          type: "button",
          onClick: () => go("Menu"),
          children: "+ Add more items"
        }), jsx(Field, {
          label: "Special instructions",
          name: "note",
          placeholder: "Less spicy, no onions\u2026"
        }), sub >= 100 && jsxs("label", {
          children: [jsx("input", {
            type: "checkbox",
            checked: promo,
            onChange: e => setPromo(e.target.checked)
          }), " ", "Apply \u09F310 student discount"]
        }), jsxs("p", {
          children: ["Subtotal \xB7 \u09F3", sub, jsx("br", {}), pickup ? "Pickup" : "Delivery", " \xB7 \u09F3", fee, jsx("br", {}), jsx("small", {
            children: pickup ? shop.location : shop.km ? "~" + shop.km + " km to UIU · ৳5 per started km · ৳25 cap" : shop.kitchen ? "Student kitchen rate" : "Free campus canteen delivery"
          }), jsx("br", {}), "Discount \xB7 \u2212\u09F3", discount]
        }), jsxs("h2", {
          children: ["Total \u09F3", sub + fee - discount]
        })]
      }), jsxs("article", {
        className: "panel",
        children: [jsx("h2", {
          children: "Checkout"
        }), role !== student ? jsx(Btn, {
          type: "button",
          onClick: () => modal("login"),
          children: "Sign in to checkout"
        }) : jsxs(Fragment, {
          children: [jsx(Field, {
            label: "Name",
            name: "name",
            defaultValue: profile.name,
            required: true
          }), jsx(Field, {
            label: "Student ID",
            name: "sid",
            defaultValue: profile.sid,
            required: true
          }), jsx(Field, {
            label: "Mobile",
            name: "phone",
            defaultValue: "01000000000",
            pattern: "01[0-9]{9}",
            required: true
          }), jsx(Field, {
            label: "Order type",
            value: pickup ? "Pickup" : "Delivery",
            options: ["Delivery", "Pickup"],
            onChange: e => setPickup(e.target.value === "Pickup")
          }), !pickup && jsxs(Fragment, {
            children: [jsx(Field, {
              label: "Deliver to",
              options: zones,
              value: location,
              onChange: e => setLocation(e.target.value)
            }), location === "Classroom" && jsx(Field, {
              label: "Room number",
              required: true,
              value: room,
              onChange: e => setRoom(e.target.value)
            })]
          }), jsx(Field, {
            label: pickup ? "Collection time" : "Delivery time",
            name: "slot",
            options: ["ASAP", ...Array.from({
              length: 16
            }, (_, n) => {
              let t = (Math.ceil(time() / 900000) + 1 + n) * 900000;
              return {
                value: t,
                label: day(t) + " · " + clock(t) + " – " + clock(t + 900000)
              };
            })]
          }), jsx(Field, {
            label: "Payment · Wallet ৳" + db.balance,
            name: "method",
            options: ["Wallet", pickup ? "Cash at pickup" : "Cash on delivery"]
          }), jsxs(Btn, {
            children: ["Place order \xB7 \u09F3", sub + fee - discount]
          })]
        })]
      })]
    })
  });
}
function Wallet() {
  let {
    db,
    role,
    change
  } = useApp();
  let list = db.ledger.filter(x => x.user === role);
  return jsx(Page, {
    title: role === student ? "Wallet" : "Earnings",
    children: jsxs("article", {
      className: "panel",
      children: [jsxs("h1", {
        children: ["\u09F3", role === student ? db.balance : list.reduce((a, x) => a + x.amount, 0)]
      }), role === student ? jsx(Btn, {
        onClick: () => change(d => pay(d, 500, "Demo top-up")),
        children: "Top up \u09F3500"
      }) : jsxs("p", {
        children: ["Today \u09F3", list.filter(x => day(x.date) === day()).length * runnerCredit, " \xB7 Last 7 days \u09F3", list.filter(x => time() - x.date < 604800000).length * runnerCredit]
      }), jsx("h2", {
        children: "Transactions"
      }), list.map((x, i) => jsxs("div", {
        className: "line row",
        children: [jsxs("span", {
          children: [x.title, " \xB7 ", clock(x.date)]
        }), jsxs("b", {
          children: ["\u09F3", x.amount]
        })]
      }, i)), !list.length && jsx("p", {
        children: "No transactions yet."
      })]
    })
  });
}

// Market
function available(i) {
  return i.stock > 0 && (!i.deadline || Date.parse(i.deadline + "+06:00") > Date.now());
}
function Shop({
  s
}) {
  let {
    db,
    change,
    browse,
    pickup
  } = useApp();
  let ratings = db.orders.filter(o => o.shop === s.id && o.rating);
  let rating = ratings.length ? (ratings.reduce((a, o) => a + o.rating, 0) / ratings.length).toFixed(1) : s.rating || "New";
  let liked = db.likes.includes(s.id);
  return jsxs("article", {
    className: "shop",
    children: [jsxs("button", {
      className: "full",
      onClick: () => browse({
        shop: s.id
      }),
      children: [jsxs("div", {
        className: "cover",
        children: [jsx(Photo, {
          id: s.image
        }), jsxs("span", {
          className: "chip",
          children: [jsx(Clock3, {
            size: 14
          }), " ", s.kitchen ? "Preorder" : s.km ? 15 + extraMinutes(s, pickup) + " min" : "10–15 min"]
        })]
      }), jsxs("div", {
        className: "line",
        children: [jsx("h3", {
          children: s.name
        }), jsxs("strong", {
          className: "rating",
          children: [jsx(Star, {
            size: 15,
            fill: "#ffae12",
            color: "#ffae12"
          }), rating]
        })]
      }), jsx("small", {
        children: s.description
      }), jsx("span", {
        className: "tariff",
        children: feeText(s, pickup)
      }), s.kitchen && jsxs("p", {
        children: [s.seller, " \xB7", " ", db.items.filter(i => i.shop === s.id && available(i)).reduce((a, i) => a + i.stock, 0), " ", "portions left"]
      })]
    }), jsx("button", {
      className: "like",
      "aria-label": "Save " + s.name,
      onClick: () => change(d => d.likes = liked ? d.likes.filter(id => id !== s.id) : [...d.likes, s.id]),
      children: jsx(Heart, {
        size: 19,
        fill: liked ? "#e66500" : "none",
        color: liked ? "#e66500" : "currentColor"
      })
    })]
  });
}
function Row({
  title,
  list,
  more
}) {
  return jsxs("section", {
    className: "block",
    children: [jsxs("div", {
      className: "line",
      children: [jsx("h2", {
        children: title
      }), jsxs("button", {
        className: "link",
        onClick: more,
        children: ["See all ", jsx(ArrowRight, {
          size: 18
        })]
      })]
    }), jsx("div", {
      className: "grid",
      children: list.map(s => jsx(Shop, {
        s: s
      }, s.id))
    })]
  });
}
function Home() {
  let {
    db,
    browse,
    pickup,
    setPickup,
    modal,
    go
  } = useApp();
  let [query, setQuery] = useState(""),
    ref = useRef();
  let hits = db.items.filter(i => db.shops[i.shop].active && matches(db, i, query)).slice(0, 4);
  return jsxs(Fragment, {
    children: [jsxs("section", {
      className: "hero",
      "aria-label": "Order on campus",
      children: [jsx(CampusScene, {}), jsxs("div", {
        className: "intro",
        children: [jsx("div", {
          className: "modes",
          children: ["Delivery", "Pickup"].map((x, i) => jsxs("button", {
            "aria-pressed": !!i === pickup,
            className: !!i === pickup ? "chosen" : "",
            onClick: () => setPickup(!!i),
            children: [i ? jsx(Store, {}) : jsx(Bike, {}), x]
          }, x))
        }), jsxs("h1", {
          children: ["Campus food,", jsx("br", {}), jsx("em", {
            children: pickup ? "to go." : "delivered."
          })]
        }), jsx("p", {
          lang: "bn",
          children: "\u0995\u09CD\u09B2\u09BE\u09B8\u09C7\u09B0 \u09AB\u09BE\u0981\u0995\u09C7, \u09AA\u099B\u09A8\u09CD\u09A6\u09C7\u09B0 \u0996\u09BE\u09AC\u09BE\u09B0 \u09B9\u09BE\u09A4\u09C7\u09B0 \u09A8\u09BE\u0997\u09BE\u09B2\u09C7\u0964"
        }), jsxs("form", {
          className: "search",
          onSubmit: e => {
            e.preventDefault();
            browse({
              q: query
            });
          },
          children: [jsx(Search, {}), jsx("input", {
            "aria-label": "Search food",
            placeholder: "Search food, drinks or shops",
            value: query,
            onChange: e => setQuery(e.target.value)
          }), jsx(Btn, {
            children: "Search"
          }), query && jsxs("div", {
            className: "hints",
            children: [hits.map(i => jsxs("button", {
              type: "button",
              onClick: () => browse({
                q: i.name
              }),
              children: [i.name, " \xB7 ", db.shops[i.shop].name]
            }, i.id)), !hits.length && "No matches"]
          })]
        })]
      })]
    }), jsx(DeliveryFees, {}), jsxs("section", {
      className: "block",
      children: [jsxs("div", {
        className: "line",
        children: [jsx("h2", {
          children: "What are you craving?"
        }), jsx("div", {
          className: "flex",
          children: [-1, 1].map(n => jsx("button", {
            "aria-label": n < 0 ? "Previous categories" : "Next categories",
            className: "round",
            onClick: () => ref.current.scrollBy({
              left: n * ref.current.clientWidth * 0.75,
              behavior: "smooth"
            }),
            children: n < 0 ? jsx(ChevronLeft, {}) : jsx(ChevronRight, {})
          }, n))
        })]
      }), jsx("div", {
        ref: ref,
        className: "cats",
        children: categories.map((c, i) => jsxs("button", {
          onClick: () => browse({
            cat: i
          }),
          children: [jsx(Photo, {
            id: images[i]
          }), c]
        }, c))
      })]
    }), jsx(Row, {
      title: "Campus favourites",
      list: db.shops.filter(s => s.active && !s.kitchen && !s.km).slice(0, 4),
      more: () => go("Shops")
    }), jsx(Row, {
      title: "Near UIU",
      list: db.shops.filter(s => s.active && s.km).slice(0, 4),
      more: () => go("Near UIU")
    }), jsx("div", {
      className: "deals",
      children: ["Under ৳100", "Today’s specials", "Ready in 15 minutes"].map((x, i) => jsxs("button", {
        onClick: () => browse([{
          budget: true
        }, {
          special: true
        }, {
          minutes: 15
        }][i]),
        children: [x, jsx(ArrowRight, {})]
      }, x))
    }), jsx(Row, {
      title: "Student kitchens",
      list: db.shops.filter(s => s.active && s.kitchen).slice(0, 4),
      more: () => go("Kitchens")
    }), jsx(Community, {})]
  });
}
function Shops({
  page
}) {
  let {
    db,
    modal
  } = useApp();
  let list = db.shops.filter(s => s.active && (page === "Saved" ? db.likes.includes(s.id) : page === "Kitchens" ? s.kitchen : page === "Near UIU" ? s.km : !s.kitchen && !s.km));
  return jsxs(Page, {
    title: page === "Kitchens" ? "Student kitchens" : page,
    action: page === "Near UIU" || page === "Shops" ? jsx(Btn, {
      onClick: () => modal("fees"),
      children: "Delivery fees"
    }) : jsx(Btn, {
      onClick: () => modal("seller"),
      children: "Start selling"
    }),
    children: [jsx("div", {
      className: "grid",
      children: list.map(s => jsx(Shop, {
        s: s
      }, s.id))
    }), !list.length && jsx(Empty, {
      children: "Save shops with the heart button."
    })]
  });
}
function matches(db, i, q) {
  return [i.name, db.shops[i.shop].name, db.shops[i.shop].aliases, db.shops[i.shop].location, ["খানস কিচেন খান্স কিচেন", "অলিম্পিয়া", "নেপচুন", "তাওয়াস কিচেন", "ব্রু কফি"][i.shop], i.shop === 3 ? "Towa's Kitchen" : "", categories[i.cat]].join(" ").replaceAll("’", "'").toLowerCase().includes(q.trim().toLowerCase().replaceAll("’", "'"));
}
function Market() {
  let {
    db,
    filters: f,
    setFilters,
    modal,
    add,
    pickup
  } = useApp();
  let set = p => setFilters({
    ...f,
    ...p
  });
  let shop = db.shops[f.shop];
  let items = db.items.filter(i => {
    let s = db.shops[i.shop];
    return s.active && (!shop || s === shop) && matches(db, i, f.q || "") && (f.cat == null || f.cat === "" || i.cat == f.cat) && (!f.budget || i.price < 100) && (!f.special || i.special) && (!f.veg || i.veg) && (!f.stock || available(i)) && (!f.kitchen || s.kitchen) && (!f.minutes || i.minutes + extraMinutes(s, pickup) <= +f.minutes) && (!f.max || i.price <= f.max) && (!f.rating || s.rating >= 4.7);
  });
  if (f.sort === "Price") items.sort((a, b) => a.price - b.price);
  if (f.sort === "Fastest") items.sort((a, b) => a.minutes + extraMinutes(db.shops[a.shop], pickup) - b.minutes - extraMinutes(db.shops[b.shop], pickup));
  if (f.sort === "Popular") items.sort((a, b) => db.orders.filter(o => o.items.some(i => i.id === b.id)).length - db.orders.filter(o => o.items.some(i => i.id === a.id)).length);
  return jsxs(Page, {
    title: shop?.name || "Explore menu",
    action: jsx(Btn, {
      kind: "soft",
      onClick: () => setFilters({}),
      children: "Clear filters"
    }),
    children: [shop && jsxs("p", {
      children: [shop.location, " \xB7 ", jsx("b", {
        children: feeText(shop, pickup)
      }), " ", shop.km && !pickup ? " · Estimated to UIU · ৳5 per started km, up to ৳25" : "", shop.id === 3 ? "· Listed hours 7 AM – 5 PM" : ""]
    }), jsxs("div", {
      className: "filters",
      children: [jsx("input", {
        placeholder: "Search menu",
        "aria-label": "Search menu",
        value: f.q || "",
        onChange: e => set({
          q: e.target.value
        })
      }), [["shop", "All shops", db.shops.map(s => s.name)], ["cat", "All categories", categories], ["minutes", "Break length", [10, 15, 20, 30]], ["sort", "Sort by", ["Price", "Fastest", "Popular"]]].map(([k, t, ops]) => jsxs("select", {
        "aria-label": t,
        value: f[k] ?? "",
        onChange: e => set({
          [k]: e.target.value
        }),
        children: [jsx("option", {
          value: "",
          children: t
        }), ops.map((x, i) => jsxs("option", {
          value: ["shop", "cat"].includes(k) ? i : x,
          children: [x, k === "minutes" ? " min" : ""]
        }, x))]
      }, k)), jsx("input", {
        type: "number",
        min: "0",
        placeholder: "Max \u09F3",
        "aria-label": "Maximum price",
        value: f.max || "",
        onChange: e => set({
          max: e.target.value
        })
      })]
    }), jsx("div", {
      className: "steps",
      children: Object.entries({
        budget: "Under ৳100",
        special: "Specials",
        veg: "Vegetarian",
        stock: "Available",
        kitchen: "Student kitchens",
        rating: "4.7+ shops"
      }).map(([k, v]) => jsx("button", {
        className: f[k] ? "selected" : "",
        onClick: () => set({
          [k]: !f[k]
        }),
        children: v
      }, k))
    }), jsxs("small", {
      children: ["Sample menu and prices \xB7 ", pickup ? "Pickup" : "Delivery", " \xB7", " ", items.length, " items"]
    }), jsx("div", {
      className: "grid",
      children: items.map(i => jsxs("article", {
        className: "food",
        children: [jsxs("button", {
          className: "full",
          onClick: () => modal({
            item: i.id
          }),
          children: [jsx(Photo, {
            id: i.image
          }), jsxs("small", {
            children: [db.shops[i.shop].name, " \xB7 ", i.minutes, " min prep ", jsx("br", {}), feeText(db.shops[i.shop], pickup)]
          }), jsx("h3", {
            children: i.name
          }), db.shops[i.shop].kitchen && jsxs("small", {
            children: [i.stock, " left \xB7 ", i.window || "Flexible pickup", " ", i.deadline && "· Order by " + i.deadline.replace("T", " ")]
          })]
        }), jsxs("div", {
          className: "line",
          children: [jsxs("b", {
            children: ["\u09F3", i.price]
          }), jsx(Btn, {
            disabled: !available(i),
            onClick: () => add(i, 1),
            children: available(i) ? jsxs(Fragment, {
              children: [jsx(Plus, {
                size: 16
              }), "Add"]
            }) : "Unavailable"
          })]
        })]
      }, i.id))
    }), !items.length && jsx(Empty, {
      children: "No dishes match these filters."
    })]
  });
}
function Detail({
  id
}) {
  let {
      db,
      add,
      pickup
    } = useApp(),
    i = db.items.find(x => x.id === id);
  let [qty, set] = useState(1);
  return jsxs(Sheet, {
    title: i.name,
    children: [jsx(Photo, {
      id: i.image
    }), jsxs("p", {
      children: [db.shops[i.shop].name, " \xB7 ", i.minutes, " minutes \xB7 ", i.stock, " portions", jsx("br", {}), jsx("b", {
        children: feeText(db.shops[i.shop], pickup)
      })]
    }), jsxs("p", {
      children: ["Ingredients \xB7 ", i.ingredients || "Ask the shop", jsx("br", {}), "Allergens \xB7 ", i.allergens || "Information unavailable"]
    }), jsx(Field, {
      label: "Quantity",
      type: "number",
      min: "1",
      max: i.stock,
      value: qty,
      onChange: e => set(+e.target.value)
    }), jsxs(Btn, {
      disabled: !available(i) || !Number.isInteger(qty) || qty < 1 || qty > i.stock,
      onClick: () => add(i, qty),
      children: ["Add to cart \xB7 \u09F3", i.price * qty]
    })]
  });
}
