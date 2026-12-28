# UIU Express

**Campus food and item delivery portal · United International University**

UIU Express is a React classroom project that lets you follow one order from a student's cart through the shop queue to delivery. Switch roles in the same browser to see how each person handles the order, how stock changes, and how the app records wallet payments and runner earnings.

## What the portal does

| User | Main actions |
| --- | --- |
| Guest | Explore the menu, view shops and student kitchens, and preview sample deliveries. |
| Student | Search food, save items, place orders, choose pickup or delivery, chat, rate orders and report issues. |
| Shop Owner | Manage stock and availability, process orders, confirm collections and download sales reports. |
| Runner | Accept delivery tasks, follow campus routes, update delivery status and view earnings. |
| Admin | Approve applications, manage shops, answer complaint tickets and review sales and delivery reports. |

## Run the complete website

1. Extract the **entire ZIP** into one folder.
2. Keep `Mehedi`, `Miraj`, `Imon`, `Kamini` and `Faysal` beside each other.
3. Open [Mehedi/index.html](Mehedi/index.html) in Chrome or Edge. Allow browser storage.
4. Select **Demo roles** in the header to choose a role. Use fictional details throughout the demo.

The five folders form one website. React, fonts, images, video and PDF tools are bundled. You can open the page directly without installing Node.js, running npm or setting up a database. Connect to the internet for tracker updates and Google Maps.

**Using VS Code?** Open the folder containing all five member folders. If you use Live Server, start it from `Mehedi/index.html` with that parent folder open as the workspace. This lets the server find the other four folders.

## Try a complete order

With fresh demo data, the student starts with **৳1,000**. Use the role name in the header to switch views without losing the order.

| Step | Role | What to do | Expected result |
| --- | --- | --- | --- |
| 1 | Student | Open Khan’s Kitchen. Add one Chicken Rice Bowl (৳160) and one Milk Tea (৳20). | The cart contains two items totaling ৳180. |
| 2 | Student | Choose **Delivery**, **Library Entrance** and **Wallet**. Leave the discount off and select **Place order**. | The first order is `UE-042`. The wallet balance falls to ৳820. |
| 3 | Shop Owner | Open the order for Khan’s Kitchen. Select **Accept order**, **Start preparing**, then **Mark ready**. | The order appears in the runner’s queue. |
| 4 | Runner | Select **Accept delivery**, **Picked Up**, then **On the Way**. Try **Track delivery**, then return to the order and select **Delivered** after handover. | The runner earns 15 demo credits. |
| 5 | Student | Open **Orders**, rate the order and select **Report issue**. | A complaint appears in **Tickets**. |
| 6 | Admin | Respond in **Tickets**. Open **Reports**, choose the date range and select **Download PDF**. | The student can read the reply. The report includes orders in the selected period. |

To repeat the example from the beginning, choose **Demo roles → Reset demo data**. This clears the current browser’s demo records, including orders and messages.

### Other flows to try

- **Pickup** — Choose pickup at checkout. After the shop marks the order ready, the owner selects **Confirm collection**. The order skips the runner queue.
- **Refund** — Cancel a wallet order as Student or reject it as Shop Owner before acceptance. Check that the app restores the balance and stock.
- **Campus map** — Choose Cafeteria and Main Entrance, then select **Preview walk**. Use **Track → Quick demo** as a guest to watch a sample delivery without changing inventory or earnings.
- **Student kitchen** — Select **Start selling** on the home page, submit a fictional application and approve it as Admin. Select the new shop in **Demo roles** and add an item under **Inventory**.

## Team and file guide

Each folder contains a different part of the same app. The table lists the team's maintenance areas and suggested Git branches.

| Member | Folder and files | Responsibilities | Branch |
| --- | --- | --- | --- |
| Md Mehedi Hasan Anik | [Mehedi/](Mehedi/) · `index.html`, `app.js`, `styles.css`, `libraries.js`, `UPDATE.md` | Entry page, navigation, role switching, shared controls, themes and PDF reports | `parts/mehedi` |
| Md. Mirajul Islam | [Miraj/](Miraj/) · `catalog.js`, `market.js`, `photos.js` | Menu data, prices, food photos, search, cart, checkout and wallet | `parts/miraj` |
| Irtesum Imon | [Imon/](Imon/) · `shop.js`, `orders.js` | Inventory, order validation, kitchen queue, status changes, refunds and chat | `parts/imon` |
| Kamini Afsin | [Kamini/](Kamini/) · `admin.js` | Applications, approvals, analytics, ratings and complaint tickets | `parts/kamini` |
| Faysal Khandokar | [Faysal/](Faysal/) · `routes.js`, `delivery.js`, `video.js` | Campus routes, map views, delivery progress, estimated arrival times and ride video | `parts/faysal` |

### Where to find the code

| Feature | File | Search for |
| --- | --- | --- |
| Navigation bar, login and role selector | [Mehedi/app.js](Mehedi/app.js) | `function App`, `Demo roles`, `Log in` |
| Search and menu filters | [Miraj/market.js](Miraj/market.js) | `function matches`, `function Market` |
| Add to cart | [Miraj/market.js](Miraj/market.js) and [Mehedi/app.js](Mehedi/app.js) | `function Detail` and `function add` |
| Checkout and payment | [Miraj/market.js](Miraj/market.js) and [Imon/orders.js](Imon/orders.js) | `function Checkout`, `function place`, `function pay` |
| Order progress | [Imon/shop.js](Imon/shop.js) and [Imon/orders.js](Imon/orders.js) | `function Ticket` and `function transition` |
| Complaints | [Kamini/admin.js](Kamini/admin.js) | `function Feedback` and `function Tickets` |
| Delivery tracking | [Faysal/delivery.js](Faysal/delivery.js) and [Faysal/routes.js](Faysal/routes.js) | `function DeliveryTracker` and `function deliveryState` |

## Delivery fees

Each order uses one shop. Checkout uses the shop’s saved distance. Moving the fee calculator slider only changes the preview.

| Order type | Demo delivery fee |
| --- | --- |
| Pickup from any shop | Free |
| Campus canteen | Free |
| Student kitchen | ৳15 |
| Nearby restaurant | ৳5 per started kilometre, capped at ৳25 |

For example, the sample BFC distance of 3.9 km costs ৳20. The runner earns 15 credits per completed delivery, independently of the fee charged to the student.

## Technology and demo limits

- **Frontend** — HTML, CSS, JavaScript and React. The bundled libraries include Lucide icons, Motion, jsPDF and AutoTable.
- **Browser storage** — `localStorage` holds demo records and the theme. `sessionStorage` keeps the selected role and shop for each tab. Student profiles share one demo cart and wallet.
- **Multiple tabs** — For a role-by-role demo, open the same local server address in several tabs in one browser profile. Make one change at a time. Opening the HTML file directly and using a local server can produce separate sets of records.
- **Privacy** — Login, payments, messages and orders are simulations. No university account or real payment is required. Shops receive no orders. Use fictional information and small test images.
- **Maps** — Runner movement uses elapsed time and estimated routes. The app does not collect live GPS data. Google Maps uses approximate locations, and the assigned runner must confirm delivery.

## Working together on GitHub

Use the [UIUXpress repository](https://github.com/miraj-004/UIUXpress). Keep this README beside the five folders so the relative links work.

1. Start from the latest shared `main` branch. Use your own GitHub account and switch to your assigned branch.
2. Edit the files for your task. Keep folder names and capitalization unchanged because the entry page loads scripts by relative path.
3. Run the combined site, test your changes and review the files staged for commit.
4. Push your branch and open a pull request into `main`. Describe what changed and how you tested it.

The project began with an AI-assisted starter. The folder assignments describe team responsibilities. Use commits and pull requests to document individual changes.

## References

The original project notes cite the [UIU campus overview](https://www.uiu.ac.bd/about-uiu/uiu-campus/), [Google Maps URLs documentation](https://developers.google.com/maps/documentation/urls/get-started) and [Uber Eats order tracking](https://help.uber.com/ubereats/stores/article/check-the-status-of-my-order-?nodeId=14ad371a-cc67-408c-8d62-34bf738dc8c6). Menu prices, walking times and delivery distances are classroom examples. Check media permissions before public distribution.
