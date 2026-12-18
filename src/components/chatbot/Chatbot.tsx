import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Bot, ChevronDown, MessageCircle, Send, X, RotateCcw, Trash2 } from "lucide-react";
import {
  CHAT_STORAGE_KEY,
  chatCategories,
  fallbackText,
  greetingText,
 
  storeProducts,
  welcomeText,
  type StoreProduct,
} from "../../data/chatbotData";
import "./Chatbot.css";

type Message = {
  id: string;
  sender: "bot" | "user";
  text: string;
  options?: boolean;
  productIds?: string[];
  followups?: boolean;
};

const initialMessages: Message[] = [];

const loadSavedMessages = (): Message[] => {
  try {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!saved) return initialMessages;
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : initialMessages;
  } catch {
    return initialMessages;
  }
};

const formatPrice = (price: number, period?: string) =>
  `₹${price.toLocaleString("en-IN")}${period ? ` ${period}` : ""}`;

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(loadSavedMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
      console.warn("Unable to save AlproCoin chat history:", error);
    }
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const productsById = useMemo(
    () => new Map(storeProducts.map((product) => [product.id, product])),
    [],
  );

  const appendUser = (text: string) => {
    setMessages((current) => [...current, {
      id: `user-${Date.now()}-${Math.random()}`,
      sender: "user",
      text,
    }]);
  };

  const appendBot = (text: string, options = false, productIds?: string[], followups = false) => {
    setIsTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, {
        id: `bot-${Date.now()}-${Math.random()}`,
        sender: "bot",
        text,
        options,
        productIds,
        followups,
      }]);
      setIsTyping(false);
    }, 450);
  };

  const categoryForText = (text: string) => {
    const normalized = text.toLowerCase();
    return chatCategories.find((category) =>
      category.keywords.some((keyword) => normalized.includes(keyword)),
    );
  };

  const productForText = (text: string): StoreProduct | undefined => {
    const normalized = text.toLowerCase();
    return storeProducts.find((product) =>
      [product.name, ...product.keywords].some((keyword) =>
        normalized.includes(keyword.toLowerCase()),
      ),
    );
  };

  const showCategory = (categoryId: string) => {
    const category = chatCategories.find((item) => item.id === categoryId);
    if (!category) return;
    appendUser(category.label);
    appendBot(
      `${category.description} Here are the available packages from our store:`,
      false,
      category.productIds,
    );
  };

  const showProduct = (product: StoreProduct) => {
    appendUser(product.name);
    appendBot(
      `${product.name}\n${product.description}\nPrice: ${formatPrice(product.price, product.period)}\n\nWould you like to explore another service or contact our team?`,
      false,
      undefined,
      true,
    );
  };

  const sendMessage = (raw: string) => {
    const text = raw.trim();
    if (!text || isTyping) return;
    setInput("");
    appendUser(text);
    const normalized = text.toLowerCase();

    if (/^(hi|hello|hey|good morning|good afternoon|good evening)[!. ]*$/i.test(text)) {
      appendBot("Hi!", false);
      window.setTimeout(() => {
        appendBot("I can help you explore Haryvion’s services. What would you like to know?", true);
      }, 700);
      return;
    }

    if (/^(menu|main menu|home|services)$/i.test(normalized)) {
      appendBot("Please choose a service category to see the available packages.", true);
      return;
    }

    if (/^(contact|contact us|contact our team|talk to someone|human support)$/i.test(normalized)) {
      appendBot("You can contact the Haryvion team at Alprocoin@gmail.com or call +91 7465877467. You can also visit our Contact page: https://www.haryvion.in/contact");
      return;
    }

    

    const product = productForText(text);
    if (product) {
      appendBot(`${product.name}\n${product.description}\nPrice: ${formatPrice(product.price, product.period)}\n\nWhat would you like to do next?`, false, undefined, true);
      return;
    }

    const category = categoryForText(text);
    if (category) {
      appendBot(`${category.label}\n${category.description}\n\nPlease select a package to view its details.`, false, category.productIds);
      return;
    }

    if (/price|pricing|cost|package|packages/i.test(text)) {
      appendBot("Here are our service categories. Choose one to view the packages and prices available in the Haryvion store.", true);
      return;
    }

    appendBot(fallbackText, true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const resetConversation = () => {
    setMessages(initialMessages);
    setInput("");
    setIsTyping(false);
  };

  const clearHistory = () => {
    setMessages([]);
    setInput("");
    setIsTyping(false);
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch (error) {
      console.warn("Unable to clear AlproCoin chat history:", error);
    } 
  };

  const renderCategoryOptions = () => (
    <div className="hary-chat-options">
      {chatCategories.map((category, index) => (
        <button key={category.id} type="button" onClick={() => showCategory(category.id)}>
          <span>{index + 1}</span>{category.label}
        </button>
      ))}
      <button className="hary-chat-contact-link" type="button" onClick={() => sendMessage("contact our team")}>
        Contact our team <span>→</span>
      </button>
    </div>
  );

  return (
    <div className="haryvion-chatbot">
      {isOpen && (
        <section className="hary-chat-panel" aria-label="AlproCoin customer support chat">
          <header className="hary-chat-header">
            <div className="hary-chat-brand">
              <div className="hary-chat-avatar"><Bot size={21} /></div>
              <div>
                <p className="hary-chat-title">AlproCoin Assistant</p>
                <p className="hary-chat-status"><span /> Online · Store assistance</p>
              </div>
            </div>
            <div className="hary-chat-actions">
              <button type="button" aria-label="Restart conversation" onClick={resetConversation} title="Restart conversation"><RotateCcw size={16} /></button>
              <button type="button" aria-label="Clear chat history" onClick={clearHistory} title="Clear saved chat"><Trash2 size={16} /></button>
              <button type="button" aria-label="Minimize chat" onClick={() => setIsOpen(false)}><ChevronDown size={21} /></button>
            </div>
          </header>

          <div className="hary-chat-messages" aria-live="polite">
            <div className="hary-chat-date">CHAT HISTORY IS SAVED ON THIS DEVICE</div>
            {messages.map((message) => (
              <div key={message.id} className={`hary-chat-row ${message.sender === "user" ? "is-user" : "is-bot"}`}>
                {message.sender === "bot" && <div className="hary-message-avatar"><Bot size={15} /></div>}
                <div className="hary-message-content">
                  <div className="hary-chat-bubble">{message.text}</div>
                  {message.options && message.sender === "bot" && renderCategoryOptions()}
                  {message.sender === "bot" && message.followups && (
                    <div className="hary-chat-followups">
                      <button type="button" onClick={() => sendMessage("main menu")}>Main menu</button>
                      <button type="button" onClick={() => sendMessage("contact our team")}>Contact us</button>
                    </div>
                  )}
                  {message.productIds && message.sender === "bot" && (
                    <div className="hary-chat-products">
                      {message.productIds.map((id) => {
                        const product = productsById.get(id);
                        if (!product) return null;
                        return (
                          <button className="hary-chat-product" key={product.id} type="button" onClick={() => showProduct(product)}>
                            <span className="hary-chat-product-category">{product.category}</span>
                            <strong>{product.name}</strong>
                            <span className="hary-chat-product-description">{product.description}</span>
                            <span className="hary-chat-product-bottom"><b>{formatPrice(product.price, product.period)}</b><em>View details →</em></span>
                          </button>
                        );
                      })}
                      <button className="hary-chat-contact-link" type="button" onClick={() => sendMessage("contact our team")}>Contact our team <span>→</span></button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="hary-chat-empty">
                <p>Start a conversation with AlproCoin.</p>
                <span>Type “Hi” to get started.</span>
              </div>
            )}
            {isTyping && <div className="hary-chat-row is-bot"><div className="hary-message-avatar"><Bot size={15} /></div><div className="hary-typing"><i /><i /><i /></div></div>}
            <div ref={endRef} />
          </div>

          <form className="hary-chat-input-area" onSubmit={handleSubmit}>
            <input ref={inputRef} value={input} onChange={(event) => setInput(event.target.value)} placeholder="Type a service or question..." aria-label="Type your message" maxLength={500} />
            <button type="submit" disabled={!input.trim() || isTyping} aria-label="Send message"><Send size={17} /></button>
          </form>
          <div className="hary-chat-footer">Powered by AlproCoin · Chat saved locally</div>
        </section>
      )}
      <button type="button" className={`hary-chat-launcher ${isOpen ? "is-open" : ""}`} onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close chat" : "Open chat"} aria-expanded={isOpen}>
        {isOpen ? <X size={25} /> : <MessageCircle size={27} />}
        {!isOpen && <span className="hary-chat-launcher-pulse" />}
      </button>
    </div>
  );
};

export default Chatbot;
