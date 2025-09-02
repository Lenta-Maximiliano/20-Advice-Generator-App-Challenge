import { useState } from "react";
import Divider from "../Divider/Divider";
import DiceButton from "../DiceButton/DiceButton";

export default function AdviceCard() {

  const [adviceNumber, setAdviceNumber] = useState(1);
  const [advice, setAdvice] = useState('Remember that spiders are more afraid of you, than you are of them.');

  const handleClick = async () => {
    try {
      const response = await fetch(`https://api.adviceslip.com/advice?timestamp=${new Date().getTime()}`);
      const data = await response.json();
      
      setAdviceNumber(data.slip.id);
      setAdvice(data.slip.advice);
    } catch (error) {
      console.error('Error al llamar la API', error);
    }
  };

  return (
    <article className="bg-[hsl(217,19%,24%)] w-[342px] rounded-xl px-[30px] pt-10 pb-16 mx-auto my-20 text-center relative md:w-[540px]">
      <h2 className="text-[hsl(150,100%,66%)] uppercase mb-6 font-bold tracking-[4px] text-xs">
        Advice <span>#{adviceNumber}</span>
      </h2>

      <p className="text-[hsl(193,38%,86%)] text-[23px] font-bold mb-6">
        {advice}
      </p>

      <Divider />
      <DiceButton onClick={handleClick} />

    </article>
  );
}