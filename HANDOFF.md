# Developer handoff

Build a module for integration into the larger **IoVado.info** system that turns a photo of an event advertisement or brochure into an event page ready for review. Use the supplied brochure/advertisement samples as inputs and the [live demo](https://agent-cico.github.io/iovado-event-intake-sandbox/) as the page-layout reference.

## Workflow to build

1. A user takes or uploads a photo and submits it to IoVado.info.
2. The module extracts the relevant event information and populates a draft event page.
3. Missing or uncertain information is flagged for correction, not invented.
4. The draft can be returned to the submitting user or routed to IoVado staff for verification before publication.

Implement the complete workflow in this repository:
**https://github.com/agent-cico/iovado-event-intake-sandbox**

The repository is public, so cloning requires no invitation. Request collaborator access to push branches directly, and submit changes through pull requests into this repository. Changes merged into `main` update the live demo.

You choose the architecture, AI tools and implementation. If additional hosting or services are needed beyond GitHub Pages, propose them. Keep the module self-contained; integration with IoVado will be agreed separately, and no access to the larger system is provided through this repository.

Keep event content in **Italian** and developer-facing instructions in **English**. Do not commit private uploads or API keys to the public repository.
