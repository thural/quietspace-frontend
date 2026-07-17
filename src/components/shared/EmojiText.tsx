import emoji from "react-easy-emoji";

const EmojiText = ({ text }: { text: string }) => (
    <>
        {(emoji(text) as unknown as React.ReactElement[]).map((element, index) => (
            <p key={index}>{element}</p>
        ))}
    </>
);

export default EmojiText;