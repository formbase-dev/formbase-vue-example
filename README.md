# Formbase + Vue Example

A simple contact form example using [Vue](https://vuejs.org) and [Formbase](https://formbase.dev).

## What is Formbase?

[Formbase](https://formbase.dev) is a form backend service that handles form submissions for you. No server code needed - just point your form to Formbase and receive submissions via email or webhooks.

## Quick Start

1. Clone this repository:
   ```bash
   git clone https://github.com/formbase-dev/formbase-vue-example.git
   cd formbase-vue-example
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Configure your Form ID:
   - Sign up at [formbase.dev](https://formbase.dev) and create a form
   - Copy your Form ID
   - Open `src/components/ContactForm.vue` and replace `YOUR_FORM_ID` with your actual Form ID

4. Start the development server:
   ```bash
   bun run dev
   ```

## How it Works

1. User fills out the contact form (name, email, message)
2. On submit, the form data is POSTed to `https://formbase.dev/s/{YOUR_FORM_ID}`
3. Formbase processes the submission and sends you a notification
4. User is redirected to a thank-you page

## Project Structure

```
├── src/
│   ├── components/
│   │   └── ContactForm.vue    # Form component with loading state
│   ├── pages/
│   │   ├── Home.vue           # Home page with contact form
│   │   └── ThankYou.vue       # Success page after submission
│   ├── router.ts              # Vue Router configuration
│   ├── style.css              # Tailwind CSS
│   ├── App.vue                # Root component
│   └── main.ts                # App entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Customization

### Adding Fields

Add new input fields in `ContactForm.vue`:

```vue
<div>
  <label for="phone">Phone</label>
  <input type="tel" id="phone" name="phone" />
</div>
```

### Changing Styles

This project uses [Tailwind CSS](https://tailwindcss.com). Modify the classes on any element to change its appearance.

## Tech Stack

- [Vue](https://vuejs.org) - UI framework
- [Vite](https://vite.dev) - Build tool
- [TypeScript](https://typescriptlang.org) - Type safety
- [Tailwind CSS](https://tailwindcss.com) - Styling
- [Vue Router](https://router.vuejs.org) - Client-side routing

## Links

- [Formbase](https://formbase.dev) - Form backend service
- [Formbase Documentation](https://formbase.dev/docs)
- [Other Formbase Examples](https://github.com/formbase-dev)

## License

MIT
