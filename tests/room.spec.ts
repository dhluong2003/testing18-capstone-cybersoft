import { expect, test } from '../fixtures/fixtures';

const sampleRooms = [
    { id: 1, name: 'NewApt D1 - Cozy studio - NU apt - 500m Bui Vien!', rate: 28 },
    { id: 8, name: 'Tầng 25 Căn hộ 1 phòng ngủ ấm cúng và hiện đại', rate: 15 },
    { id: 250254, name: 'Phong VIP', rate: 1531 },
];

test.describe('Room Details module', () => {
    test('TC_00: room cards render with their details and images', async ({ roomPage }) => {
        await roomPage.openListing();
        for (const room of sampleRooms) {
            await test.step(`Room ${room.id}`, async () => {
                const card = roomPage.roomCard(room.id);
                await expect(card).toBeVisible();
                await expect(card.locator('.ant-card-meta-title')).toContainText(room.name, { ignoreCase: true });
                await expect(card.locator('.ant-card-meta-description')).toContainText(`$${room.rate}`);
                if (room.id !== 250254) {
                    await card.scrollIntoViewIfNeeded();
                    await expect.poll(() => roomPage.getCardImageWidth(card)).toBeGreaterThan(0);
                }
            });
        }
    });

    for (const brokenCard of [
        { name: 'Phong Basic', title: 'Phong Basic' },
        { name: 'Phong VIP', title: 'Phong VIP', id: 250254 },
    ]) {
        test(`TC_00: report the broken ${brokenCard.name} card image`, async ({ roomPage }) => {
            test.fail(true, `Known site defect: ${brokenCard.name} listing image does not load.`);
            await roomPage.openListing();
            const card = brokenCard.id
                ? roomPage.roomCard(brokenCard.id)
                : roomPage.roomCardByTitle(brokenCard.title);
            await expect(card).toBeVisible();
            await card.scrollIntoViewIfNeeded();
            await expect.poll(() => roomPage.getCardImageWidth(card), { timeout: 5000 }).toBeGreaterThan(0);
        });
    }

    test('TC_01: detail titles match the listing cards', async ({ roomPage }) => {
        for (const room of sampleRooms) {
            await test.step(`Room ${room.id}`, async () => {
                await roomPage.openListing();
                const listedTitle = await roomPage.getCardTitle(room.id);
                await roomPage.open(room.id);
                await expect(roomPage.ROOM_TITLE).toHaveText(room.name, { ignoreCase: true });
                expect((await roomPage.ROOM_TITLE.innerText()).trim().toLocaleLowerCase())
                    .toBe(listedTitle.toLocaleLowerCase());
            });
        }
    });

    test('TC_02: detail prices match the listing cards', async ({ roomPage }) => {
        for (const room of sampleRooms) {
            await test.step(`Room ${room.id}`, async () => {
                await roomPage.openListing();
                const listedRate = await roomPage.getCardNightlyRate(room.id);
                await roomPage.open(room.id);
                await expect.poll(() => roomPage.getNightlyRate()).toBe(listedRate);
                expect(listedRate).toBe(room.rate);
            });
        }
    });

    test('TC_03: room gallery images load', async ({ roomPage }) => {
        for (const roomId of [1, 8]) {
            await test.step(`Room ${roomId}`, async () => {
                await roomPage.open(roomId);
                await expect(roomPage.ROOM_IMAGE.first()).toBeVisible();
                await expect.poll(async () => {
                    const widths = await roomPage.getGalleryImageWidths();
                    return widths.length > 0 && widths.every(width => width > 0);
                }).toBe(true);
            });
        }
    });

    test('TC_04: Cozy studio shows its capacity and facilities', async ({ roomPage }) => {
        await roomPage.open(1);
        await expect.poll(() => roomPage.getCapacity()).toBe(3);
        await expect.poll(() => roomPage.getFacilityNames()).toEqual(
            expect.arrayContaining(['Wifi', 'Tivi', 'Bãi đỗ xe', 'Bàn ủi', 'Hồ bơi', 'Máy giặt'])
        );
    });
});
