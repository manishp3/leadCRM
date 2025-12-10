import ChatBot from "react-chatbotify";

const Chatboat = () => {
    return (
        <ChatBot
            settings={{
                general: {
                    header: {
                        showAvatar: true,
                    },
                    launcher: {
                        label: "", // <-- remove text here
                    }
                }
            }}
        />
    );
};

export default Chatboat;