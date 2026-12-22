<script setup>
    import ModalDialog from './components/ModalDialog.vue';
    import { useModal } from './composables/useModal.js';

    const { isOpen, toOpenModal, toCloseModal } = useModal()
</script>

<template>
  <div class="container">
        <h2 style="color: #42b883; border-bottom: 3px solid #42b883; padding-bottom: 10px; margin-top: 0;">
            🎯 Задание 17: Modal Dialog (с блокировкой скролла и ESC)
        </h2>
        
        <p style="font-size: 16px; margin-bottom: 20px;">
            <strong>Суть:</strong> Переиспользуемое модальное окно. Composable управляет открытием/закрытием, родителем рендерится модалка, внутри — слот с контентом.
        </p>

        <div style="background: #f8f9fa; border-left: 4px solid #42b883; padding: 15px; margin: 20px 0; border-radius: 4px;">
            <strong style="color: #42b883;">Структура файлов:</strong>
            <pre style="background: #2d2d2d; color: #f8f8f2; padding: 15px; border-radius: 4px; overflow-x: auto; margin: 10px 0 0 0; font-family: 'Courier New', monospace; font-size: 14px;"><code>composables/useModal.js
components/
  ParentUserProfile.vue
  ModalDialog.vue</code></pre>
        </div>

        <div style="margin: 25px 0;">
            <h3 style="color: #35495e; margin-bottom: 15px;">ТЗ на composable <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">useModal()</code>:</h3>
            <ul style="margin-left: 20px;">
                <li style="margin-bottom: 10px;">Возвращает:
                    <ul style="margin-left: 20px; margin-top: 8px;">
                        <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">isOpen</code> — реактивный ref</li>
                        <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">open()</code> — открывает модалку</li>
                        <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">close()</code> — закрывает модалку</li>
                        <li><code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">toggle()</code> — переключает</li>
                    </ul>
                </li>
                <li style="margin-bottom: 10px;">При <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">open()</code>:
                    <ul style="margin-left: 20px; margin-top: 8px;">
                        <li>Добавляет класс <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">modal-open</code> на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">document.body</code> (этот класс в CSS делает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">overflow: hidden</code>)</li>
                        <li>Подписывается на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">keydown</code> — если нажат ESC, вызывает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">close()</code></li>
                    </ul>
                </li>
                <li style="margin-bottom: 10px;">При <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">close()</code>:
                    <ul style="margin-left: 20px; margin-top: 8px;">
                        <li>Убирает класс с body</li>
                        <li>Отписывается от keydown</li>
                    </ul>
                </li>
                <li><strong style="color: #e74c3c;">Важно:</strong> при размонтировании — гарантированно убрать класс и отписаться</li>
            </ul>
        </div>

        <div style="margin: 25px 0;">
            <h3 style="color: #35495e; margin-bottom: 15px;">ТЗ на родителя <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">ParentUserProfile.vue</code>:</h3>
            <ul style="margin-left: 20px;">
                <li style="margin-bottom: 10px;">Использует <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">useModal()</code></li>
                <li style="margin-bottom: 10px;">Имеет кнопку "Редактировать профиль" → вызывает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">open()</code></li>
                <li>Рендерит <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;ModalDialog :is-open="isOpen" @close="close"&gt;</code> со слотом:
                    <ul style="margin-left: 20px; margin-top: 8px;">
                        <li>Внутри — форма профиля (имя, email) и кнопки "Сохранить" / "Отмена"</li>
                    </ul>
                </li>
            </ul>
        </div>

        <div style="margin: 25px 0;">
            <h3 style="color: #35495e; margin-bottom: 15px;">ТЗ на <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">ModalDialog.vue</code>:</h3>
            <ul style="margin-left: 20px;">
                <li style="margin-bottom: 10px;">Принимает <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">props: { isOpen: Boolean }</code></li>
                <li style="margin-bottom: 10px;">Эмитит <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">close</code></li>
                <li style="margin-bottom: 10px;">Рендерит:
                    <ul style="margin-left: 20px; margin-top: 8px;">
                        <li>Бекдроп (полупрозрачный фон) — клик по нему эмитит close</li>
                        <li>Саму модалку с <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;slot /&gt;</code> для контента</li>
                        <li>Кнопку "×" в углу — эмитит close</li>
                    </ul>
                </li>
                <li style="margin-bottom: 10px;">Использует <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;Transition&gt;</code> для плавного появления/исчезновения</li>
                <li><strong style="color: #e74c3c;">Важно:</strong> если <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">isOpen === false</code>, ничего не рендерить (<code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">v-if</code>)</li>
            </ul>
        </div>

        <div style="background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin-top: 25px; border-radius: 4px;">
            <strong style="color: #856404;">Подсказка 💡:</strong>
            <ul style="margin-left: 20px; margin-top: 10px; color: #856404;">
                <li style="margin-bottom: 8px;">Класс <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">modal-open</code> на body лучше добавлять/убирать через <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">document.body.classList.add/remove</code>.</li>
                <li style="margin-bottom: 8px;">Для <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;Transition&gt;</code> используй имя, например <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">&lt;Transition name="modal"&gt;</code>, и опиши CSS-классы <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">.modal-enter-active</code>, <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">.modal-leave-active</code> и т.д.</li>
                <li style="margin-bottom: 8px;">Чтобы клик по бекдропу не срабатывал при клике внутри модалки — используй <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">@click.self</code> на бекдропе.</li>
                <li>Можно добавить <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">Teleport to="body"</code>, чтобы модалка рендерилась в конце body (избегать проблем с <code style="background: rgba(255,255,255,0.5); padding: 2px 6px; border-radius: 3px; font-family: 'Courier New', monospace;">overflow: hidden</code> на родителе).</li>
            </ul>
        </div>
  </div>
  <div class="container">
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. A hic vel voluptates doloribus enim ipsum neque? Quas illo nihil veniam, perferendis dolores in nulla adipisci, vitae eligendi dicta saepe cum!
    Modi tempora magni inventore possimus obcaecati quos dicta, blanditiis, repudiandae consequuntur laboriosam placeat explicabo praesentium ex. Nostrum natus laudantium consequuntur iste illo delectus commodi porro eius sit praesentium, velit cum!
    Nihil beatae ipsum cumque fugit nemo maiores minus facilis architecto tempora facere doloribus molestias expedita repellat adipisci deserunt, rerum minima delectus neque vero ipsa aliquam voluptas? Nulla adipisci dolorum tempora?
    Ex deleniti, pariatur nisi unde perferendis sint aut asperiores? Delectus quibusdam in eos dolore eligendi molestiae dignissimos adipisci fugit aut! Vel praesentium corporis amet ullam dignissimos deserunt officia. Rerum, ratione.
    Blanditiis atque, asperiores culpa fugiat praesentium reiciendis voluptatum ad sint aspernatur distinctio assumenda voluptate voluptas explicabo deleniti dicta ipsa pariatur temporibus numquam in, suscipit amet recusandae et. Temporibus, inventore magnam?
    Asperiores commodi assumenda at fuga deserunt tempora nisi reiciendis quibusdam expedita? Aliquid reprehenderit deleniti id hic! Tempora rerum praesentium expedita veritatis maiores cupiditate totam voluptatibus possimus, nulla consequuntur atque recusandae.
    Quis doloremque eius, illo odit incidunt architecto expedita nostrum aspernatur asperiores ducimus. Illo eveniet pariatur, nemo amet, veritatis quasi repellat, odio provident saepe repellendus ea explicabo necessitatibus eligendi animi asperiores!
    Dolor numquam eaque, autem voluptatibus explicabo ad corporis saepe qui! Doloremque pariatur, dolorum deleniti neque dicta rem quas beatae eum reiciendis assumenda praesentium ullam saepe voluptas facilis accusantium corporis modi.
    Quia cumque autem illo dolorem mollitia nisi assumenda! Nisi, voluptates libero exercitationem asperiores illum laboriosam architecto tempora totam aut itaque voluptatum modi ipsa corrupti sed molestiae deserunt dolores, delectus error!
    Quidem itaque suscipit rerum placeat molestias neque eveniet praesentium accusamus commodi repellendus animi iste obcaecati quos aperiam, sit tempore culpa provident ex. Labore architecto amet, doloribus vero minima molestiae eaque?
    Ratione cupiditate facilis aspernatur officiis harum tenetur, est eos adipisci excepturi ipsam nobis inventore laboriosam aliquam dignissimos, eum earum. Pariatur debitis nostrum magni provident voluptas aliquid fuga quidem animi nesciunt.
    Ullam provident iure blanditiis nesciunt labore suscipit aut voluptas quas architecto vitae quidem, cumque, saepe nam libero nobis qui at quam nostrum molestias ea perferendis non. Recusandae, odio! Dignissimos, fugit.
    Doloribus exercitationem dolore adipisci laboriosam suscipit ducimus excepturi, minima reprehenderit? Molestias quam odit temporibus debitis nostrum nobis ex cumque, reiciendis voluptas quidem, qui sunt necessitatibus sint neque earum at odio.
    Quos ex rerum quam quis inventore et sapiente quaerat id doloremque! Iusto consectetur, culpa dignissimos amet dolore eos ab ut quas autem minus, placeat repellat aliquid accusamus quam voluptas tempora?
    At molestiae aspernatur similique soluta dolorem necessitatibus facere numquam accusantium recusandae, reiciendis tempora quod deserunt. Delectus, neque cumque inventore ipsam necessitatibus provident, dolorum corporis facilis minima, sed sint vero. Blanditiis.
    Saepe nisi sed debitis ea cupiditate rem voluptatem dolore temporibus harum a inventore eum magnam asperiores, doloremque numquam consequuntur reprehenderit hic ipsum atque in. Velit ab laudantium accusamus rem possimus.
    Laboriosam rem quos sequi fuga, quibusdam voluptatem nam dolor, nesciunt earum harum quo, suscipit ducimus? Nobis, repellat magni! Quibusdam distinctio voluptatem ducimus facilis optio inventore reprehenderit pariatur quo sint sunt.
    Vitae doloremque ut soluta, unde voluptate tenetur nihil nam quod fuga voluptates ab, quae doloribus laborum aliquam, possimus vel beatae veritatis harum? Ab consectetur dolorem ipsa provident? Deleniti, qui error?
    Molestiae minus nihil iure dicta, animi quisquam nam pariatur earum ipsa consequuntur, possimus provident voluptatum consectetur inventore ipsum necessitatibus excepturi quae corrupti, quidem voluptatem ea vero reprehenderit facilis. At, molestiae?
    Vitae deleniti aut officiis, aliquam ex doloribus qui veniam distinctio illo neque quisquam ea nobis libero accusantium eos eaque nesciunt exercitationem non sit eum? Accusamus iure illum autem molestiae est?
    </p>
    <button @click="toOpenModal">Edit profile</button>
    <ModalDialog v-if="isOpen" @closeModal="toCloseModal">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Est atque animi qui consequuntur eum autem quisquam ex fuga nostrum architecto. Enim, quia obcaecati ratione repudiandae eveniet blanditiis itaque ad pariatur.
    Earum labore reprehenderit excepturi non optio saepe quos sequi repudiandae animi sunt nesciunt doloremque iste fugit tempore, alias debitis voluptates! Harum facilis temporibus doloribus recusandae natus reprehenderit, eius corrupti assumenda.</ModalDialog>
  </div>
</template>

<style scoped>

</style>