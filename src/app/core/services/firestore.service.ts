import { Injectable } from '@angular/core';
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, runTransaction } from 'firebase/firestore';

@Injectable({ providedIn: 'root' })
export class FirestoreService {
  private firestore = getFirestore();

  async getCollectionData(path: string, filters?: {field: string, operator: any, value: any}) {
    const collRef = collection(this.firestore, path);
    let q = query(collRef);
    if (filters) {
      q = query(collRef, where(filters.field, filters.operator, filters.value));
    }
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  }

  async addDocument(collectionName: string, data: any) {
    const colRef = collection(this.firestore, collectionName);
    return addDoc(colRef, data);
  }

  async updateDocument(collectionName: string, docId: string, data: any) {
    const docRef = doc(this.firestore, collectionName, docId);
    return updateDoc(docRef, data);
  }

  async deleteDocument(collectionName: string, docId: string) {
    const docRef = doc(this.firestore, collectionName, docId);
    return deleteDoc(docRef);
  }

  async assignEquipment(userId: string, equipmentId: string) {
    return runTransaction(this.firestore, async (transaction) => {
      const eqRef = doc(this.firestore, `equipments/${equipmentId}`);
      const eqDoc = await transaction.get(eqRef);
      if (!eqDoc.exists()) throw new Error("Equipment does not exist!");
      
      const data = eqDoc.data() as any;
      const newStock = (data.available_stock || 0) - 1;
      if (newStock < 0) throw new Error("Out of stock!");

      transaction.update(eqRef, { available_stock: newStock });
      
      const newAssignmentRef = doc(collection(this.firestore, 'assignments'));
      transaction.set(newAssignmentRef, {
        user_id: userId,
        equipment_id: equipmentId,
        assigned_at: new Date(),
        returned_at: null,
        status: 'ACTIVE'
      });
    });
  }
}
