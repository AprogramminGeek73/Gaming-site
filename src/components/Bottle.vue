<template>
  <div class="container">
    <!-- 📜 Instruction Popup -->
  <div v-if="showModal" class="modal">
    <div class="modal-content">

    <!-- ❌ Close Button -->
    <span class="close" @click="showModal = false">×</span>

    <h2> 🎮 How to Play </h2>

    <ul>
      <li>🍾 Tap the bottle to spin</li>
      <li>🚫 You cannot spin while it's spinning</li>
      <li>🎯 Bottle decides whose turn it is</li>
      <li>👻 Player 1 = Alaska</li>
      <li>😈 Player 2 = Top Player</li>
      <li>📳 Phone will vibrate when result comes</li>
      <li>🙏 case mat tarie 😜</li>
      <li>First turn is yours -- player 1 --</li>
      <li> TO PLAY FURTHER AFTER THE RESULT COME TO CHAT 😊 </li>
      <li>RULE: tip of bottle will tell whose got the turn</li>
    </ul>

  </div>
</div>
    <!-- 👤 Player 1 -->
    <div class="player player-top">
      <h2>ALASKA 🥸</h2>
    </div>

    <!-- 🍾 Bottle (click to spin) -->
    <div class="center">
      <div class="bottle-wrapper">
        <img
          src="../../public/bottle.png"
          class="bottle"
          :style="{ transform: `rotate(${rotation}deg)` }"
          @click="spinBottle"
        />
      </div>
    </div>

    <!-- 👤 Player 2 -->
    <div class="player player-bottom">
      <h2>MAIN PLAYER 😎</h2>
    </div>

    <!-- ➖ Divider -->
    <div class="divider"></div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      rotation: 0,
      showModal: true
    }
  },
  methods: {
    spinBottle() {
      const extra = Math.floor(Math.random() * 360) + 720
      this.rotation += extra
    }
  }
}
</script>

<style>
/* 📜 Modal Background */
.modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.7);

  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
}

/* 📦 Modal Box */
.modal-content {
  background: linear-gradient(135deg, #667eea, #764ba2);
  padding: 20px;
  border-radius: 15px;
  width: 80%;
  max-width: 300px;
  color: white;
  text-align: center;
  position: relative;
  animation: fadeIn 0.4s ease;
}

/* ❌ Close Button */
.close {
  position: absolute;
  top: 10px;
  right: 15px;
  font-size: 22px;
  cursor: pointer;
}

/* 📜 List */
.modal-content ul {
  text-align: left;
  margin-top: 10px;
}

.modal-content li {
  margin: 8px 0;
}

/* ✨ Animation */
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.8); }
  to { opacity: 1; transform: scale(1); }
}


.container {
  height: 100vh;
  position: relative;
  background: linear-gradient(135deg, #1a1a2e, #16213e);
  overflow: hidden;
}

/* 👤 Players */
.player {
  width: 100%;
  height: 50%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: white;
  font-size: 20px;
}

.player-top {
  position: absolute;
  top: 0;
  transform: rotate(180deg);
}

.player-bottom {
  position: absolute;
  bottom: 0;
}

/* ➖ Divider line */
.divider {
  position: absolute;
  top: 50%;
  width: 100%;
  height: 2px;
  background: rgba(255,255,255,0.3);
}

/* 🍾 Center area */
.center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

/* 🍾 Bottle 3D look */
.bottle-wrapper {
  perspective: 1000px;
  margin-bottom: 20px;
}

.bottle {
  width: 240px;
  height: 240px;
  transition: transform 2s cubic-bezier(0.25, 1, 0.5, 1);
  cursor: pointer;

  /* ✨ better look */
  filter: drop-shadow(0 10px 20px rgba(0,0,0,0.6));
}

.bottle:active {
  transform: scale(0.95);
}
/* 🎮 Button */
.btn {
  padding: 12px 25px;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  background: linear-gradient(135deg, #ff7e5f, #feb47b);
  color: white;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
}

/* ✨ Glow animation */
.bottle:hover {
  transform: scale(1.05);
}
</style>