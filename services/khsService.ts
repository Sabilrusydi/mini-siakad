import {
  doc,
  onSnapshot,
  collection,
  query,
} from 'firebase/firestore';
import { db } from '../config/firebase';

export function listenKHS(
  nim: string,
  callback: (data: any) => void
) {
  const khsRef = doc(db, 'khs', nim);

  return onSnapshot(khsRef, (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data());
    }
  });
}

export function listenMatkul(
  nim: string,
  callback: (data: any[]) => void
) {
  const matkulRef = collection(db, 'khs', nim, 'matkul');
  const q = query(matkulRef);

  return onSnapshot(q, (snap) => {
    const data = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
    callback(data);
  });
}
