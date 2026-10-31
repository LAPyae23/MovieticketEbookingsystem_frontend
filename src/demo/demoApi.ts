// Portfolio demo mode: answers every API call in the browser with sample data,
// so the app works without the Spring Boot backend. Nothing leaves the browser.

const poster = (from: string, to: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="400" height="600" fill="url(#g)"/><circle cx="310" cy="120" r="70" fill="#fff" opacity=".14"/><circle cx="80" cy="470" r="120" fill="#000" opacity=".14"/></svg>`
  );

const tile = (label: string, color: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${color}"/><text x="200" y="160" text-anchor="middle" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#fff">${label}</text></svg>`
  );

const genres = [
  { id: 1, name: "Sci-Fi" },
  { id: 2, name: "Drama" },
  { id: 3, name: "Comedy" },
  { id: 4, name: "Thriller" },
  { id: 5, name: "Romance" },
];
const genre = (...ids: number[]) => genres.filter((g) => ids.includes(g.id));

const movie = (
  id: number,
  title: string,
  status: string,
  duration: string,
  releaseDate: string,
  genreIds: number[],
  colors: [string, string],
  description: string
) => ({
  id,
  title,
  status,
  duration,
  releaseDate,
  description,
  rating: "PG-13",
  popularityRating: 4.5,
  director: "Sample Director",
  movieCast: "Sample Actor One, Sample Actor Two, Sample Actor Three",
  trailerUrl: "/demo-trailer.html",
  moviePosterUrl: poster(colors[0], colors[1]),
  genres: genre(...genreIds),
});

const year = new Date().getFullYear();
const movies = [
  movie(1, "Orbit of Glass", "Now Showing", "2h 12m", `${year}-01-15`, [1, 4], ["#312e81", "#0ea5e9"], "A salvage pilot finds a signal inside a drifting station and has one orbit to decide who to trust."),
  movie(2, "Monsoon Letters", "Now Showing", "1h 58m", `${year}-02-20`, [2, 5], ["#134e4a", "#84cc16"], "Two strangers in Yangon fall into a friendship through letters left at a tea shop."),
  movie(3, "The Last Projector", "Now Showing", "1h 46m", `${year}-03-08`, [2], ["#7f1d1d", "#f59e0b"], "A family cinema has one final screening, and everyone in town has a reason to come."),
  movie(4, "Double Booked", "Now Showing", "1h 39m", `${year}-04-12`, [3], ["#a21caf", "#f472b6"], "Two wedding planners accept the same venue on the same day. Neither will back down."),
  movie(5, "Night Ferry", "Coming Soon", "2h 03m", `${year + 1}-01-10`, [4], ["#0f172a", "#475569"], "A river ferry, a missing passenger, and a detective who was never meant to be aboard."),
  movie(6, "Paper Comets", "Coming Soon", "1h 51m", `${year + 1}-02-14`, [1, 5], ["#4c1d95", "#fb7185"], "A young astronomer and a kite maker chase the same comet across one summer."),
];

const theaters = [
  { id: 1, name: "Celestix Downtown", location: "Sule, Yangon" },
  { id: 2, name: "Celestix Lakeside", location: "Kandawgyi, Yangon" },
].map((t) => ({
  ...t,
  seatConfiguration: { row: 8, column: 10 },
  premiumSeat: { totalRows: 2, totalPrice: 12000 },
  regularSeat: { totalRows: 2, totalPrice: 9000 },
  economySeat: { totalRows: 2, totalPrice: 7000 },
  basicSeat: { totalRows: 2, totalPrice: 5000 },
}));

const isoDate = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toLocaleDateString("en-CA");
};

const times = ["10:30:00", "14:00:00", "18:30:00"];
const nowShowing = movies.filter((m) => m.status === "Now Showing");

const showtimes = nowShowing.flatMap((m) =>
  theaters.flatMap((t) =>
    [0, 1, 2].flatMap((day) =>
      times.map((time, i) => ({
        id: m.id * 1000 + t.id * 100 + day * 10 + i,
        movie: { id: m.id, title: m.title },
        theater: { id: t.id, name: t.name },
        showtimeDate: isoDate(day),
        showtimeTime: time,
        seatsAvailable: 62,
        status: "Scheduled",
        bookedSeats: ["A3", "A4", "B6", "C2", "C3", "D7", "E5", "E6", "F1", "G8"],
      }))
    )
  )
);

const grouped = (days: number[]) =>
  nowShowing.map((m) => ({
    movie: { id: m.id, title: m.title },
    theaters: theaters.map((t) => ({
      theater: { id: t.id, name: t.name },
      showtimes: showtimes
        .filter(
          (s) =>
            s.movie.id === m.id &&
            s.theater.id === t.id &&
            days.some((d) => s.showtimeDate === isoDate(d))
        )
        .map((s) => ({ id: s.id, showtimeDate: s.showtimeDate, showtimeTime: s.showtimeTime })),
    })),
  }));

const foods = [
  { id: 1, name: "Salted Popcorn", price: 3500, category: "Snacks", description: "Large tub, freshly popped.", allergens: "", photoUrl: tile("Popcorn", "#d97706") },
  { id: 2, name: "Caramel Popcorn", price: 4500, category: "Snacks", description: "Sweet and crunchy.", allergens: "Dairy", photoUrl: tile("Caramel", "#b45309") },
  { id: 3, name: "Iced Lemon Tea", price: 2500, category: "Drinks", description: "Brewed daily.", allergens: "", photoUrl: tile("Lemon Tea", "#65a30d") },
  { id: 4, name: "Cola", price: 2000, category: "Drinks", description: "Large cup with ice.", allergens: "", photoUrl: tile("Cola", "#b91c1c") },
];

const combos = [
  { id: 1, comboName: "Date Night", comboPrice: 11000, photoUrl: tile("Date Night", "#be185d"), foods: [foods[0], foods[2], foods[2]] },
  { id: 2, comboName: "Solo Treat", comboPrice: 5000, photoUrl: tile("Solo Treat", "#6d28d9"), foods: [foods[1], foods[3]] },
];

const demoUser = () => {
  const admin = localStorage.getItem("role") === "ADMIN";
  return {
    id: admin ? 1 : 2,
    name: admin ? "Demo Admin" : "Demo Customer",
    email: admin ? "admin@demo.celestix" : "customer@demo.celestix",
    role: admin ? "ADMIN" : "USER",
    profileUrl: "",
  };
};

const bookings: any[] = [
  {
    id: 9001,
    bookingId: "CX-9001",
    movieTitle: movies[1].title,
    theaterName: theaters[0].name,
    showtimeDate: isoDate(-7),
    showtimeTime: "18:30:00",
    bookingDate: isoDate(-8),
    bookingTime: "12:10:00",
    seats: "D4, D5",
    totalAmount: 18000,
    status: "Completed",
    paymentStatus: "Paid",
    customerName: "Demo Customer",
    customerEmail: "customer@demo.celestix",
    isAlreadyRequestRefund: false,
    refundStatus: null,
  },
];
const foodOrders: any[] = [];

const seatPrice = (seat: string) => {
  const row = seat.charCodeAt(0) - 65;
  return row < 2 ? 12000 : row < 4 ? 9000 : row < 6 ? 7000 : 5000;
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
const ok = (data: unknown) => json({ data, message: "Done (demo mode, nothing was saved)" });

const parseBody = (init?: RequestInit) => {
  try {
    return typeof init?.body === "string" ? JSON.parse(init.body) : {};
  } catch {
    return {};
  }
};

const route = (path: string, query: URLSearchParams, method: string, init?: RequestInit) => {
  const id = Number(path.split("/").pop());

  if (method !== "GET") {
    const body = parseBody(init);
    if (path === "/auth/login") {
      const admin = String(body.email ?? "").includes("admin");
      return ok({ token: "demo-token", role: admin ? "ADMIN" : "USER" });
    }
    if (path === "/bookings") {
      const st = showtimes.find((s) => s.id === body.showtimeId);
      const seats: string[] = body.seatNumbers ?? [];
      const nextId = 9002 + bookings.length;
      bookings.unshift({
        id: nextId,
        bookingId: `CX-${nextId}`,
        movieTitle: st?.movie.title,
        theaterName: st?.theater.name,
        showtimeDate: st?.showtimeDate,
        showtimeTime: st?.showtimeTime,
        bookingDate: isoDate(0),
        bookingTime: "12:00:00",
        seats: seats.join(", "),
        totalAmount: seats.reduce((sum, seat) => sum + seatPrice(seat), 0),
        status: "Confirmed",
        paymentStatus: "Paid",
        customerName: demoUser().name,
        customerEmail: demoUser().email,
        isAlreadyRequestRefund: false,
        refundStatus: null,
      });
      return ok({ id: nextId });
    }
    if (path === "/food-orders") {
      const items = (body.items ?? []).map((item: any) => {
        const source =
          item.type === "combo"
            ? combos.find((c) => String(c.id) === String(item.id))
            : foods.find((f) => String(f.id) === String(item.id));
        const name = (source as any)?.comboName ?? (source as any)?.name ?? "Item";
        const price = Number((source as any)?.comboPrice ?? (source as any)?.price ?? 0);
        return { itemName: name, price, quantity: item.quantity };
      });
      const totalPrice = items.reduce((sum: number, i: any) => sum + i.price * i.quantity, 0);
      foodOrders.unshift({
        id: 7001 + foodOrders.length,
        items,
        totalPrice,
        orderDate: new Date().toISOString(),
        paymentStatus: "Paid",
      });
      return ok({});
    }
    return ok({});
  }

  if (path === "/public/movies") {
    const status = query.get("status");
    return ok(status ? movies.filter((m) => m.status === status) : movies);
  }
  if (path === "/public/movies/popular") return ok(nowShowing);
  if (path === "/public/showtimes/grouped")
    return ok(grouped(query.get("retrieveAll") ? [0, 1, 2] : [0]));
  if (path === "/public/movie-genres" || path === "/movie-genres") return ok(genres);
  if (/^\/movie-genres\/\d+$/.test(path)) return ok(genres.find((g) => g.id === id));
  if (/^\/(public\/)?movies\/\d+$/.test(path)) {
    const found = movies.find((m) => m.id === id);
    return found ? ok(found) : json({ message: "Movie not found" }, 404);
  }
  if (path === "/movies/template") {
    const options = (...names: string[]) => names.map((name, i) => ({ id: i + 1, name }));
    return ok({
      ratingOptions: options("G", "PG", "PG-13", "R"),
      languageOptions: options("English", "Burmese"),
      statusOptions: options("Now Showing", "Coming Soon"),
    });
  }
  if (path === "/showtimes/template")
    return ok({
      movies: nowShowing.map((m) => ({ id: m.id, title: m.title })),
      theaters: theaters.map((t) => ({ id: t.id, name: t.name })),
      statusOptions: [
        { id: 1, name: "Scheduled" },
        { id: 2, name: "Cancelled" },
      ],
    });
  if (path === "/movies") return ok(movies);
  if (path === "/theaters") return ok(theaters);
  if (/^\/theaters\/\d+$/.test(path)) return ok(theaters.find((t) => t.id === id));
  if (path === "/showtimes") return ok(showtimes.filter((s) => s.showtimeDate === isoDate(0)));
  if (/^\/showtimes\/\d+$/.test(path)) return ok(showtimes.find((s) => s.id === id));
  if (path.startsWith("/showtimes/check-conflicts")) return ok([]);
  if (path === "/food") return json(foods);
  if (/^\/food\/\d+$/.test(path)) return json(foods.find((f) => f.id === id));
  if (path === "/food/combos") return json(combos);
  if (/^\/food\/combos\/\d+$/.test(path)) return json(combos.find((c) => c.id === id));
  if (path === "/food-orders/me") return ok(foodOrders);
  if (path === "/auth/me") return ok(demoUser());
  if (path === "/auth/me/bookings")
    return ok({
      upcoming: bookings.filter((b) => b.status === "Confirmed"),
      completed: bookings.filter((b) => b.status !== "Confirmed"),
    });
  if (path === "/bookings") return ok(bookings);
  if (path === "/refunds") return ok([]);
  if (path === "/admins")
    return ok([{ id: 1, name: "Demo Admin", email: "admin@demo.celestix" }]);
  if (path === "/dashboard/stats")
    return ok({
      totalUsers: 1284,
      totalCinemas: theaters.length,
      totalMovies: movies.length,
      totalAdmins: 1,
      totalReservations: 3462,
    });
  if (path.startsWith("/configurations/")) return ok({ value: "30" });
  return ok([]);
};

const DEMO_PREFIX = "/demo-api";
const CHAT_PATH = "/demo-chat";

export const installDemo = () => {
  const realFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(
      typeof input === "string" ? input : input instanceof URL ? input.href : input.url,
      window.location.origin
    );
    if (url.origin === window.location.origin && url.pathname === CHAT_PATH) {
      return json({
        choices: [
          {
            message: {
              content:
                "This is a demo, so the support bot is offline. Try booking a sample movie from the home page!",
            },
          },
        ],
      });
    }
    if (url.origin === window.location.origin && url.pathname.startsWith(DEMO_PREFIX)) {
      const path = url.pathname.slice(DEMO_PREFIX.length);
      return route(path, url.searchParams, (init?.method ?? "GET").toUpperCase(), init);
    }
    return realFetch(input, init);
  };

  const banner = document.createElement("div");
  banner.textContent =
    "Demo with sample data. Nothing is saved or charged. Please don't enter real card details.";
  banner.setAttribute("role", "status");
  banner.style.cssText =
    "position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:9999;max-width:calc(100vw - 24px);padding:6px 14px;border-radius:999px;background:rgba(15,10,30,.92);border:1px solid rgba(255,255,255,.2);color:#fff;font:12px/1.4 system-ui,sans-serif;text-align:center;pointer-events:none;";
  document.body.appendChild(banner);
};

export const demoLogin = (role: "USER" | "ADMIN") => {
  localStorage.setItem("token", "demo-token");
  localStorage.setItem("role", role);
  window.location.href = role === "ADMIN" ? "/admin" : "/";
};
