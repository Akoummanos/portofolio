<script setup lang="ts">
interface ContactState {
  name: string;
  email: string;
  message: string;
  website: string;
}

const form = reactive<ContactState>({
  name: "",
  email: "",
  message: "",
  website: "",
});

const submitting = ref(false);
const sent = ref(false);
const errorMessage = ref<string | null>(null);
const startedAt = ref(0);

onMounted(() => {
  startedAt.value = Date.now();
});

function validate(state: ContactState) {
  const errors: { name: keyof ContactState; message: string }[] = [];
  if (!state.name.trim())
    errors.push({ name: "name", message: "Add your name" });
  if (!state.email.trim()) {
    errors.push({ name: "email", message: "Add an email" });
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) {
    errors.push({ name: "email", message: "That email looks off" });
  }
  if (state.message.trim().length < 10) {
    errors.push({ name: "message", message: "Min 10 characters" });
  }
  return errors;
}

async function submit() {
  errorMessage.value = null;
  submitting.value = true;
  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: {
        name: form.name,
        email: form.email,
        message: form.message,
        website: form.website,
        startedAt: startedAt.value,
      },
    });
    sent.value = true;
    form.name = "";
    form.email = "";
    form.message = "";
    form.website = "";
    startedAt.value = Date.now();
    setTimeout(() => {
      sent.value = false;
    }, 4000);
  } catch (err: unknown) {
    const status =
      typeof err === "object" && err !== null && "statusCode" in err
        ? (err as { statusCode?: number }).statusCode
        : undefined;
    if (status === 429) errorMessage.value = "Too many attempts — try later.";
    else if (status === 400)
      errorMessage.value = "Please check the fields and try again.";
    else if (status === 502)
      errorMessage.value = "Mail service unavailable. Try again shortly.";
    else errorMessage.value = "Could not send. Check connection and retry.";
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section
    id="contact"
    class="section content-shell mx-auto"
    aria-labelledby="contact-title"
  >
    <div class="label" aria-label="Section 04 Contact · arrival">
      <span>/CONTACT</span><span class="phase-code">· ARR</span>
    </div>
    <div class="contact-card">
      <h2 id="contact-title">Want to get in touch?</h2>
      <p>
        I’m most useful where business logic is messy, data is scattered, and
        the product needs a backend that can make the whole workflow feel
        simple. If that sounds like what you’re building, say hi — I’d love to
        hear about it and see if I can help.
      </p>

      <UForm
        :state="form"
        :validate="validate"
        class="contact-form"
        @submit="submit"
      >
        <div class="hp-field" aria-hidden="true">
          <label for="contact-website">Website</label>
          <input
            id="contact-website"
            v-model="form.website"
            type="text"
            tabindex="-1"
            autocomplete="off"
            name="website"
          />
        </div>
        <div class="contact-form-row">
          <UFormField label="Name" name="name" class="contact-field">
            <UInput
              v-model="form.name"
              placeholder="Your name"
              autocomplete="name"
              size="lg"
              class="w-full"
            />
          </UFormField>
          <UFormField label="Email" name="email" class="contact-field">
            <UInput
              v-model="form.email"
              type="email"
              placeholder="you@company.com"
              autocomplete="email"
              size="lg"
              class="w-full"
            />
          </UFormField>
        </div>
        <UFormField label="Message" name="message" class="contact-field">
          <UTextarea
            v-model="form.message"
            placeholder="What are you building, and what would you want me to do?"
            :rows="5"
            size="lg"
            class="w-full"
          />
        </UFormField>
        <div class="contact-form-actions">
          <UButton
            type="submit"
            :loading="submitting"
            :disabled="submitting || sent"
            :color="sent ? 'success' : 'primary'"
            :icon="sent ? 'i-lucide-check' : undefined"
            variant="solid"
            size="lg"
          >
            {{ sent ? "Sent" : submitting ? "Sending…" : "Send message" }}
          </UButton>
          <span
            v-if="errorMessage"
            class="contact-form-hint contact-form-error"
            role="alert"
          >
            {{ errorMessage }}
          </span>
          <span v-else-if="sent" class="contact-form-hint contact-form-success">
            Thanks — I'll get back to you soon.
          </span>
        </div>
      </UForm>

      <div class="contact-actions" aria-label="Contact links">
        <a
          class="action"
          href="https://linkedin.com/in/akoumianakism"
          target="_blank"
          rel="noreferrer"
          >linkedin</a
        >
        <a
          class="action"
          href="https://github.com/akoumianakism"
          target="_blank"
          rel="noreferrer"
          >github</a
        >
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-card {
  margin-top: 40px;
  border: 1px solid color-mix(in srgb, var(--border) 86%, transparent);
  border-radius: 12px;
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--bg-surface) 78%, transparent),
    color-mix(in srgb, var(--navy-deep) 78%, transparent)
  );
  backdrop-filter: blur(14px) saturate(108%);
  -webkit-backdrop-filter: blur(14px) saturate(108%);
  padding: clamp(24px, 4vw, 32px);
}

.contact-card h2 {
  margin: 0 0 12px;
  font-size: clamp(28px, 4vw, 32px);
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.contact-card p {
  margin: 0;
  color: var(--text-secondary);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 28px;
}

.hp-field {
  position: absolute;
  left: -9999px;
  top: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
  opacity: 0;
  pointer-events: none;
}

.contact-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.contact-field :deep(label) {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--text-mono);
}

.contact-form-actions {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 4px;
}

.contact-form-hint {
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-mono);
}

.contact-form-error {
  color: #e57373;
}

.contact-form-success {
  color: var(--green-soft, #7ec98a);
}

.contact-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid color-mix(in srgb, var(--border) 60%, transparent);
}

.action {
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, #d9edf0 16%, transparent);
  border-radius: 100px;
  background: color-mix(in srgb, var(--navy-deep) 54%, transparent);
  padding: 10px 15px;
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-primary);
  cursor: pointer;
  transition:
    border-color 180ms var(--ease),
    background 180ms var(--ease);
}

.action:hover {
  border-color: color-mix(in srgb, var(--green-soft) 30%, transparent);
  background: color-mix(in srgb, var(--bg-hover) 64%, transparent);
}

@media (max-width: 620px) {
  .contact-form-row {
    grid-template-columns: 1fr;
  }

  .contact-card {
    padding: 22px 20px;
    border-radius: 10px;
  }

  .contact-card h2 {
    font-size: clamp(26px, 8vw, 31px);
  }

  .contact-actions {
    gap: 10px;
  }

  .action {
    flex: 1 1 calc(50% - 6px);
    min-width: 0;
    padding-inline: 12px;
  }

  .action:first-child {
    flex-basis: 100%;
  }
}

@media (max-width: 430px) {
  .contact-card {
    padding-inline: 18px;
  }

  .action {
    flex-basis: 100%;
  }
}
</style>
