/** The moment the whole page is about: a customer asks, you reply, they go silent. */
export function LostChat() {
  return (
    <div
      role="img"
      aria-label="Example chat: a customer asks for the price, you reply, and they never answer."
      className="mx-auto flex w-full max-w-[19rem] flex-col text-base font-medium [@media(max-height:600px)]:hidden"
    >
      <span className="chat-in self-start rounded-2xl rounded-bl-md bg-[#ececec] px-4 py-2 text-ink">Price?</span>
      <span className="chat-in mt-2 self-end rounded-2xl rounded-br-md bg-ink px-4 py-2 text-white [animation-delay:500ms]">
        Hi! Here are the details.
      </span>
      <span className="chat-in mt-1 self-end pr-1 text-[15px] [animation-delay:1100ms]">Seen</span>
    </div>
  );
}
