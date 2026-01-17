import { NextRequest, NextResponse } from 'next/server';
import * as admin from 'firebase-admin';

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY || '{}');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  });
}

const db = admin.firestore();

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const docId = params.id;
    const doc = await db.collection('documents').doc(docId).get();

    if (!doc.exists) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    return NextResponse.json({
      id: doc.id,
      ...doc.data(),
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch document' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const docId = params.id;
    const data = await request.json();

    await db.collection('documents').doc(docId).update(data);

    return NextResponse.json({
      message: 'Document updated successfully',
      id: docId,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to update document' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const docId = params.id;
    await db.collection('documents').doc(docId).delete();

    return NextResponse.json({
      message: 'Document deleted successfully',
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to delete document' },
      { status: 500 }
    );
  }
}
