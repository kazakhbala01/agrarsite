import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  new: ['confirmed', 'cancelled'],
  confirmed: ['processing', 'cancelled'],
  processing: ['shipped', 'cancelled'],
  shipped: ['delivered'],
  delivered: [],
  cancelled: [],
};

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const body = await req.json();

    const order = await prisma.order.findUnique({ where: { id } });
    if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });

    const validTransitions = ALLOWED_TRANSITIONS[order.status] || [];
    if (!validTransitions.includes(body.status) && order.status !== body.status) {
       return NextResponse.json({ message: `Invalid status transition from ${order.status} to ${body.status}` }, { status: 400 });
    }

    const updated = await prisma.order.update({
      where: { id },
      data: { 
         status: body.status, 
         adminNotes: body.adminNotes ?? order.adminNotes 
      }
    });

    return NextResponse.json(updated);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    return NextResponse.json({ message: error.message }, { status: 400 });
  }
}
