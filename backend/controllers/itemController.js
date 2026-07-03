import Item from "../models/Item.js";

// GET all items with optional filters
export const getItems = async (req, res) => {
  try {
    const { search, category, condition, sort } = req.query;
    let query = { isActive: true };

    if (category && category !== "All") query.category = category;
    if (condition && condition !== "All") query.condition = condition;
    if (search) query.title = { $regex: search, $options: "i" };

    let sortOption = { createdAt: -1 }; // Newest first default
    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };

    const items = await Item.find(query)
      .sort(sortOption)
      .populate("seller", "name email location");

    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET single item
export const getItemById = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate("seller", "name email location createdAt");

    if (!item) return res.status(404).json({ message: "Item not found" });

    // Increment views
    item.views += 1;
    await item.save();

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// POST create item
export const createItem = async (req, res) => {
  try {
    const { title, price, location, category, condition, description } = req.body;

    const item = new Item({
      title,
      price,
      location,
      category,
      condition,
      description,
      seller: req.user.id,
    });

    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// DELETE item (only by owner)
export const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    if (item.seller.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    await item.deleteOne();
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};