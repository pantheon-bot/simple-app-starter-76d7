import { NextResponse } from 'next/server';
import db from '@/lib/db';

// GET all notes
export async function GET() {
  try {
    const notes = await db
      .selectFrom('notes')
      .selectAll()
      .orderBy('created_at', 'desc')
      .execute();

    return NextResponse.json(notes);
  } catch (error) {
    console.error('Failed to fetch notes:', error);
    return NextResponse.json(
      { error: 'Failed to fetch notes' },
      { status: 500 }
    );
  }
}

// POST create a new note
export async function POST(request: Request) {
  try {
    const { content } = await request.json();

    if (!content || typeof content !== 'string') {
      return NextResponse.json(
        { error: 'Content is required' },
        { status: 400 }
      );
    }

    const newNote = await db
      .insertInto('notes')
      .values({ content })
      .executeTakeFirst();

    // Fetch the created note (MySQL doesn't support RETURNING)
    const createdNote = await db
      .selectFrom('notes')
      .selectAll()
      .where('id', '=', Number(newNote.insertId))
      .executeTakeFirst();

    return NextResponse.json(createdNote, { status: 201 });
  } catch (error) {
    console.error('Failed to create note:', error);
    return NextResponse.json(
      { error: 'Failed to create note' },
      { status: 500 }
    );
  }
}
