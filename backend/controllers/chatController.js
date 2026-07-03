import Chat from "../models/Chat.js";

// GET all chats for logged-in user
export const getMyChats = async (req, res) => {
  try {
    const chats = await Chat.find({ participants: req.user.id })
      .populate("participants", "name email")
      .populate("item", "title price")
      .sort({ updatedAt: -1 });

    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET messages in a chat
export const getChatMessages = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id)
      .populate("messages.sender", "name");

    if (!chat) return res.status(404).json({ message: "Chat not found" });

    // Security: only participants can read
    if (!chat.participants.includes(req.user.id))
      return res.status(403).json({ message: "Not authorized" });

    res.json(chat.messages);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST send a message (creates chat if not exists)
export const sendMessage = async (req, res) => {
  try {
    const { receiverId, itemId, text } = req.body;

    // Find existing chat between these two users about this item
    let chat = await Chat.findOne({
      participants: { $all: [req.user.id, receiverId] },
      item: itemId,
    });

    if (!chat) {
      chat = new Chat({
        participants: [req.user.id, receiverId],
        item: itemId,
        messages: [],
      });
    }

    chat.messages.push({ sender: req.user.id, text });
    await chat.save();

    res.status(201).json(chat);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};