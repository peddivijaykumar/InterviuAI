import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";
import "../styles/voiceinterview.css";
import "../styles/global.css";

const QUESTION_TIME = 10;

export default function VoiceInterview({ resumeId, onGoBack }) {
  const mountRef = useRef(null);
  const modelRef = useRef(null);

  const mixerRef = useRef(null);
  const actionsRef = useRef([]);
  const clockRef = useRef(new THREE.Clock());

  const timerRef = useRef(null);

  const [question, setQuestion] = useState("");
  const [displayText, setDisplayText] = useState("");
  const [userAnswer, setUserAnswer] = useState("");
  const [status, setStatus] = useState("Click Start Interview");
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
    camera.position.set(0, 1.2, 2.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setSize(450, 450);
    renderer.setClearColor(0x000000, 0);

    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement);
    }

    // lights
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(5, 10, 5);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambient);

    // loader
    const loader = new GLTFLoader();
    loader.load("/models/interviewer3.glb", (gltf) => {
      const model = gltf.scene;

      model.scale.set(1.5, 1.5, 1.5);

      const box = new THREE.Box3().setFromObject(model);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      // center model
      model.position.x -= center.x;
      model.position.y -= center.y;
      model.position.z -= center.z;

      // show upper body
      model.position.y -= size.y * 0.05;

      // camera framing
      camera.position.set(0, size.y * 0.6, size.z * 1.2);  // 🔥 move camera higher
      camera.lookAt(0, size.y * 0.6, 0); 

      modelRef.current = model;
      scene.add(model);

      // animations
      if (gltf.animations && gltf.animations.length > 0) {
        const mixer = new THREE.AnimationMixer(model);
        mixerRef.current = mixer;

        const actions = gltf.animations.map((clip) =>
          mixer.clipAction(clip)
        );

        actionsRef.current = actions;

        // 🔥 IMPORTANT: STOP animation initially
        actions.forEach((action) => {
          action.play();        // initialize
          action.paused = true; // freeze
        });

        console.log("✅ Animations ready (paused)");
      } else {
        console.log("❌ No animations in model");
      }
    });

    let animationId;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const delta = clockRef.current.getDelta();

      if (mixerRef.current) {
        mixerRef.current.update(delta);
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);

      if (mountRef.current && renderer.domElement) {
        try {
          mountRef.current.removeChild(renderer.domElement);
        } catch (e) {}
      }

      renderer.dispose();
    };
  }, []);

  const typeText = async (text) => {
    setDisplayText("");
    for (let i = 0; i < text.length; i++) {
      setDisplayText((prev) => prev + text[i]);
      await new Promise((res) => setTimeout(res, 25));
    }
  };

  // 🔥 SPEAK WITH CONTROLLED ANIMATION
  const speak = (text) => {
    return new Promise((resolve) => {
      const utter = new SpeechSynthesisUtterance(text);

      // ▶️ START animation
      actionsRef.current.forEach((action) => {
        action.paused = false;
        action.reset();
        action.play();
      });

      let talking = true;

      const animateTalking = () => {
        if (!talking) return;

        if (modelRef.current) {
          modelRef.current.position.y =
            Math.sin(Date.now() * 0.003) * 0.02;
        }

        requestAnimationFrame(animateTalking);
      };

      animateTalking();

      utter.onend = () => {
        talking = false;

        // ⏸ PAUSE animation (not stop)
        actionsRef.current.forEach((action) => {
          action.paused = true;
        });

        resolve();
      };

      speechSynthesis.speak(utter);
    });
  };

  const listen = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setStatus("❌ Speech not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.start();
    setStatus("🎤 Listening...");

    recognition.onresult = (e) => {
      const text = e.results[0][0].transcript;

      setUserAnswer(text);
      setStatus("✅ Answer recorded");

      if (text.length > 5) {
        setScore((s) => s + 1);
      }
    };

    recognition.onerror = () => {
      setStatus("⚠️ Mic error");
    };
  };

  const startTimer = (next) => {
    clearInterval(timerRef.current);
    let t = QUESTION_TIME;
    setTimeLeft(t);

    timerRef.current = setInterval(() => {
      t--;
      setTimeLeft(t);
      if (t <= 0) {
        clearInterval(timerRef.current);
        next();
      }
    }, 1000);
  };

  const nextQuestion = async () => {
    try {
      setStatus("Fetching question...");
      setUserAnswer("");

      const res = await fetch(
        `http://localhost:5000/api/voice-interview/question/${resumeId}`
      );

      const data = await res.json();

      if (data.question === "Interview completed") {
        setCompleted(true);
        setStatus("🏁 Interview Finished");
        return;
      }

      setQuestion(data.question);

      setStatus("🤖 Thinking...");
      await typeText(data.question);

      await speak(data.question);

      listen();
      startTimer(nextQuestion);

    } catch (err) {
      console.error(err);
      setStatus("❌ Server error");
    }
  };

const resetInterview = async () => {
  clearInterval(timerRef.current);

  // 🔥 RESET BACKEND STATE
  try {
    await fetch(
      `http://localhost:5000/api/voice-interview/reset/${resumeId}`,
      { method: "POST" }
    );
  } catch (err) {
    console.error("Reset failed", err);
  }

  // frontend reset
  setQuestion("");
  setDisplayText("");
  setUserAnswer("");
  setStatus("Click Start Interview");
  setTimeLeft(QUESTION_TIME);
  setScore(0);
  setCompleted(false);

  actionsRef.current.forEach((action) => {
    action.paused = true;
  });

  speechSynthesis.cancel();
};

  return (
    <div className="voice-container">
      <h1 className="voice-title">🤖 AI Interviewer</h1>

      <div className="interview-frame">
        <div className="left-panel">
          <div ref={mountRef} className="model-container" />
        </div>

        <div className="right-panel">
          <div className="question-box">
            <h3 className="section-title">🧠 Question:</h3>
            <p className="question-text">
              {displayText || "Click Start to begin interview"}
              <span className="blink">|</span>
            </p>
          </div>

          <div className="answer-box">
            <h3 className="section-title">🎤 Your Answer:</h3>
            <p className="answer-text">
              {userAnswer || "Your spoken answer will appear here..."}
            </p>
          </div>

          <div className="stats-container">
            <h2 className="timer-text">⏳ {timeLeft}s</h2>
            {/* <h3 className="score-text">⭐ Score: {score}</h3> */}
          </div>

          <p className="status-text">Status: {status}</p>

          {!completed && question === "" && (
            <button className="start-btn" onClick={nextQuestion}>
              Start Interview
            </button>
          )}

          {completed && (
            <div className="result-box">
              <h2 className="result-title">🎉 Interview Completed</h2>
              <h3 className="final-score">Your Score: {score}</h3>

              <button className="start-btn" onClick={resetInterview}>
                🔄 Retake Interview
              </button>
            </div>
          )}

          <button className="back-btn" onClick={onGoBack}>
            ⬅️ Go Back
          </button>
        </div>
      </div>
    </div>
  );
}