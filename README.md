# Shuvin Diamonds

Static diamond jewelry storefront inspired by large catalog jewelry sites, with a diamond-first layout, product filtering, cart drawer, and simple payment surface.

## Change Product Pictures

Open `script.js` and edit the `image` field inside the `products` array.

```js
{
  name: "Round Solitaire Diamond Ring 1.20 CT",
  image: "your-new-image-path-or-url.jpg"
}
```

You can use local images later by placing them in an `assets` folder and setting paths like:

```js
image: "assets/ring-01.jpg"
```

## Payment Notes

The current checkout is a clean front-end surface:

- India: UPI display flow with `shuvin@upi`
- All regions: Razorpay placeholder flow

When you are ready for real payments, connect Razorpay through a backend order API. Do not put secret Razorpay keys directly in front-end JavaScript.
