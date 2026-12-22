// limits.js'in beklediği depo arayüzünün Firestore uygulaması. Anahtar "koleksiyon/belge" biçimindedir.
const ALREADY_EXISTS = 6; // gRPC durum kodu

export function firestoreStore(db) {
  return {
    transact: (fn) => db.runTransaction((transaction) => fn({
      get: async (key) => (await transaction.get(db.doc(key))).data(),
      set: (key, data) => { transaction.set(db.doc(key), data); },
    })),
    create: (key, data) => db.doc(key).create(data).then(() => true, (error) => {
      if (error.code === ALREADY_EXISTS) return false;
      throw error;
    }),
  };
}
