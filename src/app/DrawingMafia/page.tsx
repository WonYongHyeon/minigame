"use client";

import { useState } from "react";
import { useRouter } from "next/navigation"; // App Router는 next/navigation 사용

export default function LoginPage() {
  const [nickname, setNickname] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [showCodeInput, setShowCodeInput] = useState(false);
  const router = useRouter();

  // 방 만들기
  const handleCreateRoom = () => {
    if (!nickname) return alert("닉네임을 입력해주세요!");

    // 6자리 랜덤 코드 생성
    const newCode = Math.random().toString(36).substring(2, 8).toUpperCase();

    // 닉네임을 쿼리 스트링이나 로컬 스토리지로 전달
    // 여기서는 간단하게 URL 파라미터로 전달할게요
    router.push(`/DrawingMafia/room/${newCode}?nickname=${encodeURIComponent(nickname)}`);
  };

  // 참여하기
  const handleJoinRoom = () => {
    if (!showCodeInput) {
      setShowCodeInput(true);
      return;
    }
    if (!nickname || !roomCode) return alert("닉네임과 코드를 입력해주세요!");

    router.push(`/DrawingMafia/room/${roomCode}?nickname=${encodeURIComponent(nickname)}`);
  };

  return (
    <main className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-black text-indigo-600 mb-2">
          DRAWING MAFIA
        </h1>
        <p className="text-slate-500 font-medium">
          한 획으로 진실을 그리거나, 거짓을 숨기거나.
        </p>
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            닉네임
          </label>
          <input
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:border-indigo-500 outline-none transition"
            placeholder="이름을 입력하세요"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={handleCreateRoom}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition"
          >
            방 만들기
          </button>
          <button
            onClick={handleJoinRoom}
            className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-4 rounded-xl transition"
          >
            {showCodeInput ? "입장하기" : "참여하기"}
          </button>
        </div>

        {showCodeInput && (
          <div className="pt-2">
            <input
              type="text"
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
              maxLength={6}
              className="w-full px-4 py-2 text-center text-xl tracking-widest border-b-2 border-dashed border-slate-300 outline-none uppercase text-indigo-600 font-bold"
              placeholder="방 코드 6자리"
              autoFocus
            />
          </div>
        )}
      </div>
    </main>
  );
}
