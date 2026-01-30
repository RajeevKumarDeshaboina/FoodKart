import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

function VoiceAssistant({ foods = [], setCart }) {
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice Assistant not supported in this browser");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      const command = event.results[event.results.length - 1][0].transcript
        .toLowerCase()
        .trim();

      console.log("Voice:", command);
      handleCommand(command);
    };

    // 🔥 Auto restart after each phrase
    recognition.onend = () => {
      if (listening) recognition.start();
    };

    recognitionRef.current = recognition;
  }, [listening]);

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    recognitionRef.current.start();
    setListening(true);
    speak("Voice assistant activated");
  };

  const stopListening = () => {
    recognitionRef.current.stop();
    setListening(false);
    speak("Voice assistant stopped");
  };

  const handleCommand = (command) => {
    // NAVIGATION (NO PAGE RELOAD)
    if (command.includes("home")) {
      navigate("/");
      return speak("Opening home page");
    }

    if (command.includes("cart")) {
      navigate("/cart");
      return speak("Opening your cart");
    }

    if (command.includes("login")) {
      navigate("/login");
      return speak("Opening login page");
    }

    if (command.includes("signup")) {
      navigate("/signup");
      return speak("Opening signup page");
    }

    if (command.includes("ai")) {
      navigate("/ai");
      return speak("Opening AI recommendations");
    }

    if (command.includes("group")) {
      navigate("/group");
      return speak("Opening group ordering");
    }

    if (command.includes("orders")) {
      navigate("/orders");
      return speak("Showing your orders");
    }

    if (command.includes("track")) {
      navigate("/tracking");
      return speak("Opening tracking page");
    }

    // ADD TO CART
    if (command.includes("add")) {
      const found = foods.find((food) =>
        command.includes(food.name.toLowerCase())
      );

      if (found) {
        setCart((prev) => [...prev, { ...found, qty: 1 }]);
        return speak(`${found.name} added to cart`);
      } else {
        return speak("Sorry, that item is not available");
      }
    }

    // FALLBACK
    speak("Sorry, I did not understand that");
  };

  return (
    <div style={styles.container}>
      {!listening ? (
        <button onClick={startListening} style={styles.btn}>
          🎤 Voice On
        </button>
      ) : (
        <button onClick={stopListening} style={styles.stopBtn}>
          ⛔ Voice Off
        </button>
      )}
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    zIndex: 9999,
  },
  btn: {
    padding: "12px 20px",
    borderRadius: "30px",
    background: "linear-gradient(135deg, #f5c77a, #c9973a)",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
  },
  stopBtn: {
    padding: "12px 20px",
    borderRadius: "30px",
    background: "#ff4d4d",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
    color: "white",
  },
};

export default VoiceAssistant;
