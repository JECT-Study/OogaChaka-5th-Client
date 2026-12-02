export const familyKeys = {
  invitations: ['familyInvitations'] as const,
  invitation: (invitationId: number) => ['familyInvitations', invitationId] as const,
};
