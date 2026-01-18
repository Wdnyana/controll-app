<script lang="ts">
  export let onClick: () => void;
  export let active: boolean = false;
  export let disabled: boolean = false;
  export let variant: 'default' | 'danger' | 'circle' = 'default';
  
  // Style variant
  let baseClass = "neu-btn flex items-center justify-center font-bold tracking-wide select-none";
  let sizeClass = variant === 'circle' ? "w-12 h-12 rounded-full" : "w-full py-4 rounded-xl";
  let colorClass = variant === 'danger' ? "text-red-400 hover:text-red-300" : "text-cyan-400 hover:text-cyan-300";
  
  // Jika disabled
  $: finalClass = disabled ? "opacity-50 cursor-not-allowed neu-inset" : `${baseClass} ${sizeClass} ${colorClass}`;
</script>

<button 
  on:click={onClick} 
  {disabled}
  class={finalClass}
  class:neu-inset={active} 
>
  <slot /> </button>