<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  text: {
    type: String,
    required: true
  },
  tag: {
    type: String,
    default: 'span'
  },
  intensity: {
    type: Number,
    default: 1.0
  },
  delayBase: {
    type: Number,
    default: 0
  }
})

const isScattered = ref(false)
const isSettled = ref(true)

// Phân tách câu thành từ và từng ký tự riêng biệt kèm vector tán xạ ngẫu nhiên (Golden angle distribution)
const parsedWords = computed(() => {
  if (!props.text) return []
  const words = props.text.split(' ')
  let globalCharIndex = 0

  return words.map((word) => {
    const chars = word.split('').map((char) => {
      // Tính vector phân tán đa chiều: góc tỏa đều, cự ly và độ xoay ngẫu nhiên
      const angle = (globalCharIndex * 137.5 * Math.PI) / 180
      const dist = (24 + (globalCharIndex % 7) * 5) * props.intensity
      const sx = Math.cos(angle) * dist
      const sy = Math.sin(angle) * (dist * 0.75)
      const rot = (((globalCharIndex % 9) - 4) * 5) * props.intensity
      const scale = 0.85 + (globalCharIndex % 5) * 0.06
      const delay = (globalCharIndex % 8) * 16 // ms vi sai hữu cơ

      globalCharIndex++

      return {
        char,
        style: {
          '--sx': `${sx.toFixed(1)}px`,
          '--sy': `${sy.toFixed(1)}px`,
          '--sr': `${rot.toFixed(1)}deg`,
          '--ss': scale.toFixed(2),
          '--delay': `${delay}ms`,
          '--base-delay': `${props.delayBase}ms`
        }
      }
    })

    return { word, chars }
  })
})

onMounted(() => {
  isScattered.value = false
  isSettled.value = true
})
</script>

<template>
  <component
    :is="tag"
    class="scatter-text-wrapper"
    :class="{ 'is-settled': isSettled }"
  >
    <span
      v-for="(w, wIdx) in parsedWords"
      :key="wIdx"
      class="scatter-word"
    >
      <span
        v-for="(c, cIdx) in w.chars"
        :key="cIdx"
        class="scatter-char"
        :class="{ 'is-scattered': isScattered }"
        :style="c.style"
      >{{ c.char }}</span>
      <span v-if="wIdx < parsedWords.length - 1" class="scatter-space">&nbsp;</span>
    </span>
  </component>
</template>

<style scoped>
.scatter-text-wrapper {
  display: inline-block;
  cursor: inherit;
  user-select: text;
  -webkit-user-select: text;
  position: relative;
}

.scatter-word {
  display: inline-block;
  white-space: nowrap;
}

.scatter-space {
  display: inline;
}

/* Ký tự tĩnh, sắc nét ngay khi paint, màu thừa kế từ container cha */
.scatter-char {
  display: inline-block;
  transform: none;
  opacity: 1;
  color: inherit;
  text-shadow: none;
  filter: none;
}

.scatter-char.is-scattered,
.scatter-text-wrapper.is-settled .scatter-char {
  transform: none;
  opacity: 1;
  color: inherit;
  text-shadow: none;
  filter: none;
}
</style>
