"use client";
import React, { useEffect, useState } from "react";
import AddToList from "../WishListActions/AddToWishList";
import RemoveFromList from "../WishListActions/RemoveFormList";

const LOCAL_KEY = "wishlistIds_v1";

function safeParse(raw: string | null): string[] {
  try {
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function getLocalWishlist(): string[] {
  return safeParse(localStorage.getItem(LOCAL_KEY));
}

function saveLocalWishlist(ids: string[]) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent("wishlist:changed", { detail: ids }));
  } catch (e) {
    console.error("Failed to save wishlist to localStorage", e);
  }
}

function addIdToLocal(id: string) {
  const ids = getLocalWishlist();
  if (!ids.includes(id)) {
    ids.push(id);
    saveLocalWishlist(ids);
  }
}

function removeIdFromLocal(id: string) {
  const ids = getLocalWishlist().filter((x) => x !== id);
  saveLocalWishlist(ids);
}

type Item = {
  _id?: string;
  id?: string;
  productId?: string;
};


function extractIdsFromApiData(data: unknown): string[] {
  if (!data) return [];
  if (Array.isArray(data)) {
    if (data.length === 0) return [];
    if (typeof data[0] === "string") return data as string[];
    return (data as Item[])
      .map((it) => it._id ?? it.id ?? it.productId ?? "")
      .filter(Boolean);
    }
  return [];
}

export default function WishListbtn({ id }: { id: string }) {
  const [inList, setInList] = useState<boolean>(false);
  const [list, setList] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const ids = getLocalWishlist();
      setInList(ids.includes(id));
      setList(ids);
    } catch (error: unknown) {
      if (error instanceof Error) {
        setMessage(`${error.message} ⚠️`);
      } else {
        setMessage("Problem connecting to the server ⚠️");
      }
    }
  

   
    function onWishlistChanged(e: unknown) {
      const event = e as CustomEvent<string[]>; 
      const ids = event.detail ?? getLocalWishlist();
      setInList(ids.includes(id));
      setList(ids);
    }
    window.addEventListener("wishlist:changed", onWishlistChanged);

    // also listen to storage event (other tabs)
    function onStorage(e: StorageEvent) {
      if (e.key === LOCAL_KEY) {
        const ids = safeParse(e.newValue);
        setInList(ids.includes(id));
        setList(ids);
      }
    }
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener("wishlist:changed", onWishlistChanged);
      window.removeEventListener("storage", onStorage);
    };
  }, [id]);

  // toggle with optimistic UI and revert on failure
  async function toggleHandler() {
    if (inList) {
      // optimistic: remove locally first
      setInList(false);
      removeIdFromLocal(id);

      try {
        const res = await RemoveFromList(id);
        if (res?.status === "success") {
          // if API returns the updated list, sync it
          const ids = extractIdsFromApiData(res.data);
          if (ids.length) {
            saveLocalWishlist(ids);
            setList(ids);
            setInList(ids.includes(id));
          }
        } else {
          // revert if failed
          addIdToLocal(id);
          setInList(true);
          console.error("RemoveFromList failed", res);
        }
      } catch (err) {
        // revert
        addIdToLocal(id);
        setInList(true);
        console.error("RemoveFromList error", err);
      }
    } else {
      // optimistic: add locally first
      setInList(true);
      addIdToLocal(id);

      try {
        const res = await AddToList(id);
        if (res?.status === "success") {
          const ids = extractIdsFromApiData(res.data);
          if (ids.length) {
            saveLocalWishlist(ids);
            setList(ids);
            setInList(ids.includes(id));
          }
        } else {
          // revert if failed
          removeIdFromLocal(id);
          setInList(false);
          console.error("AddToList failed", res);
        }
      } catch (err) {
        removeIdFromLocal(id);
        setInList(false);
        console.error("AddToList error", err);
      }
    }
  }

  return (
    <>
      <i
        onClick={toggleHandler}
        className={`fa-solid fa-heart text-2xl cursor-pointer ${
          inList ? "text-red-500" : "text-black"
        }`}
        aria-pressed={inList}
      />
      <hr />
      {message && <p className="mt-4 text-center">{message}</p>}
      {list && <p className="mt-4 text-center"></p>}
    </>
  );
}
