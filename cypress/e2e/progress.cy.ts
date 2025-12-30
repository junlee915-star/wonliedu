describe('Lecture Progress', () => {
    beforeEach(() => {
        // Mock Supabase Auth and Data
        cy.intercept('GET', '**/auth/v1/user', {
            statusCode: 200,
            body: {
                id: 'test-user-id',
                aud: 'authenticated',
                role: 'authenticated',
                email: 'test@example.com',
            }
        }).as('getUser');

        // Mock Lecture Data
        cy.intercept('GET', '**/rest/v1/lectures*', {
            statusCode: 200,
            body: {
                id: 'test-lecture-id',
                title: 'Test Lecture',
                description: 'Test Description',
                video_url: 'https://test.com/video.mp4',
                category: 'intro'
            }
        }).as('getLecture');

        // Mock Initial Progress (Not completed)
        cy.intercept('GET', '**/rest/v1/progress*', {
            statusCode: 200,
            body: null // No progress yet
        }).as('getProgress');

        // Mock Progress Save (Upsert)
        cy.intercept('POST', '**/rest/v1/progress*', {
            statusCode: 201,
            body: {}
        }).as('saveProgress');
    });

    it('should mark as completed after playing for 1 minute', () => {
        cy.visit('/lectures/test-lecture-id');

        // Wait for page load
        cy.wait('@getUser');
        cy.wait('@getLecture');

        // Assert video player is visible
        cy.get('video').should('exist'); // react-player renders a video tag usually

        // Simulate video progress manually since controlling video time in headless is hard
        // We can trigger the internal state change if we could access component, 
        // but easier to spy on the network call if we can trigger it.
        // Or, since we updated the logic to use playedSeconds > 60, 
        // passing that via props might be needed if we were unit testing.
        // For E2E, we might need to rely on the fact that VideoPlayer calls onProgress.

        // However, playing 60s in a real test is too slow.
        // In a real scenario, we might manipulate the video element.
        cy.window().then((win) => {
            // Find the video element
            const video = win.document.querySelector('video');
            if (video) {
                // Seek to 61 seconds
                video.currentTime = 61;
                // Dispatch timeupdate to trigger react-player's onProgress
                video.dispatchEvent(new Event('timeupdate'));
            }
        });

        // Verify that the save request was sent with is_completed: true
        cy.wait('@saveProgress').then((interception) => {
            expect(interception.request.body.is_completed).to.be.true;
        });

        // UI should show "수강 완료"
        cy.contains('수강 완료').should('be.visible');
    });
});
