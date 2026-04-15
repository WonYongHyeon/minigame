"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import * as Ably from "ably";

export default function GameRoom({ params }: { params: { id: string } }) {
  const searchParams = useSearchParams();
  const nickname = searchParams.get("nickname") || "익명";
  const roomId = params.id;

  const [players, setPlayers] = useState([]);
  const [isGameStarted, setIsGameStarted] = useState(false);

  useEffect(() => {
    // 1. Ably 클라이언트 초기화
    const ably = new Ably.Realtime({
      key: process.env.NEXT_PUBLIC_ABLY_API_KEY,
      clientId: nickname, // 닉네임을 ID로 사용
    });

    const channel = ably.channels.get(`room:${roomId}`);

    // 2. Presence 구독 (누가 들어오고 나가는지 감시)
    channel.presence.subscribe((member) => {
      channel.presence.get((err, members) => {
        if (!err) setPlayers(members || []);
      });
    });

    // 3. 내가 방에 들어왔음을 알림
    channel.presence.enter({ nickname });

    // 4. 게임 시작 신호 대기
    channel.subscribe("game-start", (message) => {
      setIsGameStarted(true);
      // 여기서부터 캔버스 화면으로 전환 로직
    });

    return () => {
      channel.presence.leave();
      ably.close();
    };
  }, [roomId, nickname]);

  return (
    <div className="min-h-screen bg-slate-100 p-8">
      {!isGameStarted ? (
        // 대기실 UI
        <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-lg p-10 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">대기실: {roomId}</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {players.map((player) => (
              <div key={player.clientId} className="bg-indigo-50 p-4 rounded-xl border-2 border-indigo-100 font-bold text-indigo-700">
                🎨 {player.clientId} {player.clientId === nickname && "(나)"}
              </div>
            ))}
          </div>
          
          <p className="text-slate-500 mb-6">{players.length}명의 예술가가 대기 중...</p>
          
          <button 
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-all"
            onClick={() => {/* 게임 시작 메시지 전송 로직 */}}
          >
            게임 시작 (방장만)
          </button>
        </div>
      ) : (
        // 캔버스 게임 UI (여기에 그림판 컴포넌트 삽입)
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">누가 마피아일까?</h2>
          <canvas className="bg-white border-4 border-slate-800 rounded-lg shadow-2xl mx-auto" width={600} height={400} />
        </div>
      )}
    </div>
  );
}