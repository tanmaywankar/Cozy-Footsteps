import { useGameStore } from './store/useGameStore';

export default function App() {
  const { state, addSteps, resetSave } = useGameStore();

  return (
    <div className="flex min-h-dvh w-screen items-center justify-center bg-neutral-200 p-0 sm:p-4 font-['Poppins',sans-serif] select-none">
      <main className="flex h-dvh sm:h-[844px] w-full max-w-[430px] flex-col justify-between bg-[#F7F8FA] p-6 sm:rounded-3xl sm:shadow-xl">
        <h1>hello world</h1>
      </main>
    </div>
  );
}