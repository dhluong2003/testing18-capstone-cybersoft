import { Locator, Page } from '@playwright/test';
import { BasePage } from './base/BasePage';

const BASE_URL = 'https://demo5.cybersoft.edu.vn';

export class RoomPage extends BasePage {
    readonly START_DATE_SELECTOR: Locator;
    readonly END_DATE_SELECTOR: Locator;
    readonly ROOM_IMAGE: Locator;
    readonly FACILITIES: Locator;
    readonly ROOM_TITLE: Locator;
    readonly ROOM_CAPACITY: Locator;
    readonly ROOM_CARDS: Locator;
    readonly BOOKING_PANEL: Locator;

    constructor(page: Page) {
        super(page);
        this.START_DATE_SELECTOR = page.getByText('Nhận phòng', { exact: true }).locator('..');
        this.END_DATE_SELECTOR = page.getByText('Trả phòng', { exact: true }).locator('..');
        this.ROOM_IMAGE = page.locator('.ant-image-img');
        this.FACILITIES = page.getByRole('heading', { name: 'Các tiện ích đi kèm' }).locator('..');
        this.ROOM_TITLE = page.locator('h2').first();
        this.ROOM_CAPACITY = page.locator('p').filter({ hasText: /^\d+\s*Khách\s*•/ });
        this.ROOM_CARDS = page.locator('a[href^="/room-detail/"] > .listAllRoom');
        this.BOOKING_PANEL = page.getByRole('button', { name: 'Đặt phòng' }).locator('..');
    }

    async open(roomId: number): Promise<void> {
        await this.page.goto(`${BASE_URL}/room-detail/${roomId}`);
        await this.ROOM_TITLE.filter({ hasText: /\S/ }).waitFor();
    }

    async openListing(): Promise<void> {
        await this.page.goto(`${BASE_URL}/rooms`);
        await this.ROOM_CARDS.first().waitFor();
    }

    roomCard(roomId: number): Locator {
        return this.page.locator(`a[href="/room-detail/${roomId}"] > .listAllRoom`);
    }

    roomCardByTitle(title: string): Locator {
        return this.ROOM_CARDS.filter({ hasText: title }).first();
    }

    async getCardTitle(roomId: number): Promise<string> {
        return (await this.roomCard(roomId).locator('.ant-card-meta-title span.truncate').innerText()).trim();
    }

    async getCardNightlyRate(roomId: number): Promise<number> {
        const text = await this.roomCard(roomId).locator('.ant-card-meta-description').innerText();
        return this.parseDollarAmount(text);
    }

    async getNightlyRate(): Promise<number> {
        const text = await this.BOOKING_PANEL.locator('span.font-bold').first()
            .filter({ hasText: /\d/ }).innerText();
        return this.parseDollarAmount(text);
    }

    async getCapacity(): Promise<number> {
        const text = await this.ROOM_CAPACITY.innerText();
        const match = text.match(/^(\d+)\s*Khách/);
        if (!match) throw new Error(`Room capacity not found in: ${text}`);
        return Number(match[1]);
    }

    async getFacilityNames(): Promise<string[]> {
        const names = await this.FACILITIES.locator('.grid > div > span:last-child').allTextContents();
        return names.map(name => name.trim());
    }

    async getCardImageWidth(card: Locator): Promise<number> {
        return card.locator('img.swiper-image').first()
            .evaluate(image => (image as HTMLImageElement).naturalWidth);
    }

    async getGalleryImageWidths(): Promise<number[]> {
        return this.ROOM_IMAGE.evaluateAll(images =>
            images.map(image => (image as HTMLImageElement).naturalWidth)
        );
    }

    private parseDollarAmount(text: string): number {
        const match = text.match(/\$\s*([\d,]+)/);
        if (!match) throw new Error(`Dollar amount not found in: ${text}`);
        return Number(match[1].replace(/,/g, ''));
    }
}
