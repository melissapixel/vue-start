<script setup>
  import Quote from './ui/Quote.vue';

</script>

<template>
  <section>
    <img src="../img/Hero.jpg" alt="">
    <div class="section__text">
      <h3>Howard Roark</h3>
      <p>Roark is convinced that the creator is an egoist in the absolute sense, while collectivism is the creed of the parasite—the second-rate human being.</p>
      <Quote quoteText="«While the measure of one’s abilities may vary, the fundamental principle remains the same: the degree of a person’s independence, initiative, and dedication to their work defines their talent as a professional and their value as a human being. Independence is the sole criterion for one’s significance and worth—it is about who a person is and how they regard themselves, rather than what they have or have not done for others. There is no substitute for personal dignity, and there is no other scale by which to measure it than independence.»"/>
    </div>
  </section>

</template>

<style lang="scss" scoped>
  section {
    gap: $fluid-gap;
    
    .section__text {
      justify-content: space-around;
    }
  }
</style>