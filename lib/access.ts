import { db } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { MemberRole } from '@prisma/client';

const writeRoles: MemberRole[] = [MemberRole.OWNER, MemberRole.ADMIN, MemberRole.PAYROLL_MANAGER];
const approvalRoles: MemberRole[] = [MemberRole.OWNER, MemberRole.ADMIN, MemberRole.APPROVER];

export async function requireSession() {
  const session = await getSession();
  if (!session) throw new Error('UNAUTHORIZED');
  return session;
}

export async function getAccessibleDossiers() {
  const session = await requireSession();
  return db.dossier.findMany({
    where: {
      organization: { suspended:false, memberships: { some: { userId: session.id } } },
      OR: [
        { access: { none: {} } },
        { access: { some: { userId: session.id } } },
      ],
    },
    include: {
      _count: { select: { employees: true } },
      payrollPeriods: { orderBy: [{ year: 'desc' }, { month: 'desc' }], take: 1 },
    },
    orderBy: { name: 'asc' },
  });
}

export async function requireDossierAccess(dossierId: string, mode: 'read'|'write'|'approve' = 'read') {
  const session = await requireSession();
  const dossier = await db.dossier.findFirst({
    where: { id: dossierId, organization: { suspended:false, memberships: { some: { userId: session.id } } } },
    include: {
      organization: { include: { memberships: { where: { userId: session.id } } } },
      access: { where: { userId: session.id } },
    },
  });
  if (!dossier) throw new Error('FORBIDDEN');
  const orgRole = dossier.organization.memberships[0]?.role;
  const explicit = dossier.access[0]?.role;
  if (dossier.access.length === 0 && (await db.dossierAccess.count({where:{dossierId}})) > 0) throw new Error('FORBIDDEN');
  const role = explicit || orgRole;
  if (!role) throw new Error('FORBIDDEN');
  if (mode === 'write' && !writeRoles.includes(role)) throw new Error('FORBIDDEN');
  if (mode === 'approve' && !approvalRoles.includes(role)) throw new Error('FORBIDDEN');
  return { session, dossier, role };
}

export async function audit(data:{userId?:string;organizationId?:string;action:string;entityType:string;entityId?:string;metadata?:unknown}) {
  await db.auditLog.create({data:{
    userId:data.userId,
    organizationId:data.organizationId,
    action:data.action,
    entityType:data.entityType,
    entityId:data.entityId,
    metadata:data.metadata as any,
  }});
}
