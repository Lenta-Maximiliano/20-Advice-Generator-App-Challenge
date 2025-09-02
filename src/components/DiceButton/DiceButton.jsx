export default function DiceButton({ onClick }) {
  return (
    <div
      className="bg-[hsl(150,100%,66%)] w-[66px] h-[66px] rounded-full grid place-content-center absolute bottom-[-33px] left-[138px] cursor-pointer hover:drop-shadow-[0_0_16px_hsl(150,100%,66%)] md:left-[237px]"
      onClick={onClick}
    >
      <img src="./images/icon-dice.svg" alt="dado" />
    </div>
  );
}