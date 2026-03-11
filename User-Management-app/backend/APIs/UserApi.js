// Create mini-express app
import exp from "express";
import { UserModel } from "../Models/UserModel.js";
export const UserApp = exp.Router();

//USER API ROUTES

// Create User
UserApp.post("/users", async (req, res, next) => {
  try {
    const newUser = req.body;
    const newUserDocument = new UserModel(newUser);
    let user = await newUserDocument.save();
    res.status(201).json({ message: "User created", payload: user });
  } catch (err) {
    next(err);
  }
});

// Read all Users
UserApp.get("/users", async (req, res, next) => {
  try {
    let usersList = await UserModel.find({ status: true });
    res.status(200).json({ message: "users", payload: usersList });
  } catch (err) {
    next(err);
  }
});

// Read a User by ID
UserApp.get("/users/:id", async (req, res, next) => {
  try {
    let uid = req.params.id;
    let user = await UserModel.findOne({ _id: uid, status: true });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json({ message: "user found", payload: user });
  } catch (err) {
    next(err);
  }
});

// Update user by ID (complete replacement or partial update)
UserApp.put("/users/:id", async (req, res, next) => {
  try {
    let uid = req.params.id;
    let updates = req.body;
    let user = await UserModel.findByIdAndUpdate(uid, updates, {
      new: true,
      runValidators: true,
    });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json({ message: "user updated", payload: user });
  } catch (err) {
    next(err);
  }
});

// Delete a User by ID (soft delete)
UserApp.delete("/users/:id", async (req, res, next) => {
  try {
    let uid = req.params.id;
    let user = await UserModel.findByIdAndUpdate(uid, { $set: { status: false } });
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json({ message: "User removed" });
  } catch (err) {
    next(err);
  }
});

// Activate User (change status to true)
UserApp.patch("/users/:id", async (req, res, next) => {
  try {
    let uid = req.params.id;
    let user = await UserModel.findByIdAndUpdate(
      uid,
      { $set: { status: true } },
      { new: true }
    );
    res.status(200).json({ message: "User activated", payload: user });
  } catch (err) {
    next(err);
  }
});
