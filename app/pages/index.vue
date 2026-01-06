<script setup lang="ts">
const p1Rating = ref(0)
const p2Rating = ref(0)
const isLong = ref(true)

const p1RaceTo = ref(0)
const p2RaceTo = ref(0)

const { calcShort, calcLong } = useRaceCalculator()

const calc = () => {
  const result = isLong.value
    ? calcLong(p1Rating.value, p2Rating.value)
    : calcShort(p1Rating.value, p2Rating.value)

  p1RaceTo.value = result.raceToOne
  p2RaceTo.value = result.raceToTwo
}

watch([p1Rating, p2Rating, isLong], calc)
</script>

<template>
  <div>
    <div>
      <input type="number" v-model="p1Rating" autofocus />
      <input type="number" v-model="p2Rating" />
      <input type="checkbox" v-model="isLong" />
    </div>

    <p>{{ p1RaceTo }} - {{ p2RaceTo }}</p>
  </div>
</template>
