<script setup>
import { useId } from 'vue'
import backgroundImage from '../assets/header-low-poly.svg'

defineProps({
  title: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  leftmost: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'icon'].includes(value),
  },
})

const titleId = useId()
</script>

<template>
  <section
    class="title-text-icon"
    :aria-labelledby="titleId"
    :style="{ backgroundImage: `url(${backgroundImage})` }"
  >
    <div class="title-text-icon__inner">
      <h2 :id="titleId" class="title-text-icon__title">
        {{ title }}
      </h2>

      <div
        class="title-text-icon__content"
        :class="`title-text-icon__content--${leftmost}-first`"
      >
        <p class="title-text-icon__text">
          {{ text }}
        </p>

        <img
          class="title-text-icon__icon"
          :src="icon"
          alt=""
          aria-hidden="true"
        />
      </div>
    </div>

      <hr class="title-text-icon__hr" />
  </section>

</template>