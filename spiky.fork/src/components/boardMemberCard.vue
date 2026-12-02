<script setup>
import { ref, watch } from 'vue'

const props = defineProps({ member: { type: Object, required: true } })
const photoFailed = ref(false)
watch(() => props.member.photo, () => { photoFailed.value = false })
</script>

<template>
  <article class="member-card">
    <div class="member-card__position">{{ member.position }}</div>
    <div class="member-card__portrait">
      <img
        v-if="member.photo && !photoFailed"
        :src="member.photo"
        :alt="`Retrato de ${member.name}`"
        loading="lazy"
        decoding="async"
        @error="photoFailed = true"
      />
      <div v-else class="member-card__placeholder" aria-label="Fotografía no disponible" role="img">
        <svg viewBox="0 0 160 180" fill="none" aria-hidden="true">
          <circle cx="80" cy="60" r="29" />
          <path d="M26 160v-16a54 54 0 0 1 108 0v16" />
        </svg>
      </div>
    </div>
    <div class="member-card__details">
      <h3>{{ member.name }}</h3>
      <p>{{ member.degree }}</p>
    </div>
  </article>
</template>

<style scoped>
.member-card {
  min-width: 0;
  overflow: hidden;
  border: 1px solid #dce8df;
  border-top: 3px solid #266e49;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 8px 24px #173c2710;
  text-align: center;
}
.member-card__position {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 64px;
  box-sizing: border-box;
  padding: 16px;
  color: #266e49;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.member-card__portrait {
  aspect-ratio: 1 / 1.05;
  margin: 0 16px;
  overflow: hidden;
  border-radius: 10px;
  background: #eaf2ed;
}
.member-card__portrait img,
.member-card__placeholder { display: block; width: 100%; height: 100%; }
.member-card__portrait img { object-fit: cover; object-position: center 30%; }
.member-card__placeholder {
  display: grid;
  place-items: center;
  background: radial-gradient(circle at 50% 35%, #f8fcf9, #dfebe3);
}
.member-card__placeholder svg {
  width: 58%;
  stroke: #789984;
  stroke-width: 2;
  stroke-linecap: round;
}
.member-card__details { padding: 22px 18px 26px; overflow-wrap: anywhere; }
.member-card h3 {
  margin: 0 0 10px;
  color: #153c29;
  font-family: inherit;
  font-size: 20px;
  font-weight: 650;
  line-height: 1.25;
  letter-spacing: -0.4px;
}
.member-card p { margin: 0; color: #5c7063; font-size: 13px; line-height: 1.6; }
</style>
