import { NextRequest, NextResponse } from 'next/server';
import { readEvents, writeEvents } from '@/lib/events-store';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { eventId, name, email, role, residence } = body;

    if (!eventId || !name || !email) {
      return NextResponse.json(
        { success: false, message: 'Missing required fields: eventId, name, email' },
        { status: 400 },
      );
    }

    const events = await readEvents();
    const eventIndex = events.findIndex((e) => e.id === eventId);

    if (eventIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Event not found' },
        { status: 404 },
      );
    }

    const registration = {
      name,
      email,
      role: role || 'ABA Professional / Therapist',
      residence: residence || 'Nigeria',
      registeredAt: new Date().toISOString(),
    };

    if (!events[eventIndex].registrations) {
      events[eventIndex].registrations = [];
    }

    events[eventIndex].registrations.push(registration);

    const success = await writeEvents(events);
    if (!success) {
      return NextResponse.json(
        { success: false, message: 'Failed to save registration' },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, message: 'Registration saved' });
  } catch (err) {
    console.error('Registration error:', err);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 },
    );
  }
}
