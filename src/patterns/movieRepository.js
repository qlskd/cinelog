
import {
  collection,
  addDoc,
  query,
  where,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase";

import { adaptMovie } from "./movieAdapter";

const movieCollection = collection(db, "movies");

export const movieRepository = {
  async getAll(userId) {
    const q = query(
      movieCollection,
      where("userId", "==", userId)
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((item) => adaptMovie(item));
  },

  async create(data) {
    return await addDoc(movieCollection, data);
  },

  async update(id, data) {
    return await updateDoc(doc(db, "movies", id), data);
  },

  async delete(id) {
    return await deleteDoc(doc(db, "movies", id));
  },
};
