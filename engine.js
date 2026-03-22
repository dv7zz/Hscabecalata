// engine.js - Mod: HS CABEÇA ULTRA
export class SensitivityEngine {
    constructor() {
        this.clampValue = 32; // Trava mais baixa para não passar da cabeça
        this.filterWeight = 0.65; // Filtro pesado (Zero Tremor)
        this.sensitivityScale = 2.1; // Escala alta para o "puxadão" sair fácil
        this.lastV = { x: 0, y: 0 };
    }

    apply(dx, dy) {
        // Estabilização de Eixo: Prioriza o movimento vertical (Y)
        const smoothedX = dx * 0.4; // Reduz desvio lateral
        const smoothedY = dy * 1.2; // Aumenta precisão da subida

        const fx = smoothedX * this.filterWeight + this.lastV.x * (1 - this.filterWeight);
        const fy = smoothedY * this.filterWeight + this.lastV.y * (1 - this.filterWeight);

        const mag = Math.sqrt(fx*fx + fy*fy);
        const limit = Math.min(mag / this.clampValue, 1);
        
        // Curva de HS: Acelera no meio do caminho e freia no topo
        const curve = Math.sin(limit * Math.PI / 2);

        let outX = fx * curve * this.sensitivityScale;
        let outY = fy * curve * this.sensitivityScale;

        // Trava Final Anti-Céu
        if (mag > this.clampValue) {
            const s = this.clampValue / mag;
            outX *= s; outY *= s;
        }

        this.lastV = { x: outX, y: outY };
        return { x: outX, y: outY };
    }
}