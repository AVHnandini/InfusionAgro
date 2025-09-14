// src/components/VoiceInterface.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";


export default function VoiceInterface() {
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();
  const [reply, setReply] = useState("");
  const navigate = useNavigate();

  if (!browserSupportsSpeechRecognition) {
    return <span>Your browser does not support speech recognition.</span>;
  }

  // Speak the reply using Speech Synthesis
  const speak = (text: string) => {
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US"; // you can change language here
    synth.speak(utterance);
  };

  // Generate a reply and perform navigation when user stops speaking
  const handleProcessCommand = () => {
    let response = "Sorry, I didn't understand.";
    const command = transcript.toLowerCase();

    // Helper to match any keyword
    const matches = (...keywords: string[]) => keywords.some(k => command.includes(k));

    if (matches("dashboard", "go to dashboard", "open dashboard")) {
      response = "Opening dashboard.";
      if (window.location.pathname.startsWith("/farmer")) {
        navigate("/farmer/dashboard");
      } else if (window.location.pathname.startsWith("/customer")) {
        navigate("/customer/dashboard");
      } else {
        navigate("/");
      }
    } else if (matches("home", "go to home", "open home page")) {
      response = "Going to home page.";
      navigate("/");
    } else if (matches("crop prediction", "predict crop", "open crop prediction")) {
      response = "Opening crop prediction.";
      navigate("/farmer/crop-prediction");
    } else if (matches("inventory", "manage inventory", "open inventory")) {
      response = "Opening inventory management.";
      navigate("/farmer/inventory");
    } else if (matches("market price", "open market price", "check prices", "check market price")) {
      response = "Checking market price.";
      navigate("/farmer/market-price");
    } else if (matches("fertilizer", "fertilizers", "open fertilizers", "go to fertilizers")) {
      response = "Opening fertilizers.";
      navigate("/farmer/fertilizers");
    } else if (matches("government scheme", "schemes", "open government schemes", "show government schemes")) {
      response = "Showing government schemes.";
      navigate("/farmer/government-schemes");
    } else if (matches("disease detection", "detect disease", "open disease detection")) {
      response = "Opening disease detection.";
      // You can trigger a modal or navigation here if needed
    } else if (matches("cart", "shopping cart", "open cart", "show my cart")) {
      response = "Opening your cart.";
      navigate("/customer/cart");
    } else if (matches("iot", "bluetooth", "sensors", "open iot", "open bluetooth")) {
      response = "Opening IoT sensors.";
      navigate("/farmer/bluetooth-iot");
    } else if (matches("login", "open login page", "go to login")) {
      response = "Going to login page.";
      navigate("/login");
    } else if (matches("register", "sign up", "go to register")) {
      response = "Going to registration page.";
      navigate("/register");
    }

    setReply(response);
    speak(response);
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-bold mb-3 text-gray-900 dark:text-gray-100">
        Voice Assistant
      </h3>

      <div className="mb-3">
        <div className="font-semibold text-xs text-gray-600 dark:text-gray-300 mb-1">Try these voice commands:</div>
        <ul className="list-disc list-inside text-xs text-gray-600 dark:text-gray-300 space-y-0.5">
          <li>Go to dashboard / Open dashboard / Dashboard</li>
          <li>Go to home / Open home page / Home</li>
          <li>Open crop prediction / Crop prediction / Predict crop</li>
          <li>Open inventory / Manage inventory / Inventory</li>
          <li>Check market price / Open market price / Market price / Check prices</li>
          <li>Open fertilizers / Go to fertilizers / Fertilizer / Fertilizers</li>
          <li>Show government schemes / Open government schemes / Government scheme / Schemes</li>
          <li>Open disease detection / Disease detection / Detect disease</li>
          <li>Open cart / Show my cart / Cart / Shopping cart</li>
          <li>Open IoT sensors / Open Bluetooth / IoT / Bluetooth / Sensors</li>
          <li>Go to login / Open login page / Login</li>
          <li>Go to register / Sign up / Register</li>
        </ul>
      </div>

      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
        <strong>Status:</strong> {listening ? "🎙️ Listening..." : "🛑 Stopped"}
      </p>

      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
        <strong>You said:</strong> {transcript || "Say something..."}
      </p>

      <p className="text-sm text-green-700 dark:text-green-400 mb-4">
        <strong>Assistant:</strong> {reply || "Waiting for command..."}
      </p>

      <div className="flex gap-3">
        <button
          onClick={() => SpeechRecognition.startListening({ continuous: true })}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl shadow"
        >
          Start
        </button>
        <button
          onClick={() => {
            SpeechRecognition.stopListening();
            handleProcessCommand();
          }}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl shadow"
        >
          Stop & Reply
        </button>
        <button
          onClick={() => {
            resetTranscript();
            setReply("");
          }}
          className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-xl shadow"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
