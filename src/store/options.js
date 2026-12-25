const state = {
  leftDrawerOpen: false
}

const getters = {
  leftDrawerOpen: state => state.leftDrawerOpen
}

const mutations = {
  SET_LEFT_DRAWER (state, opened) {
    state.leftDrawerOpen = opened
  }
}

const actions = {
  updateLeftDrawer ({ commit, state }, payload) {
    const next = payload && payload.updates && typeof payload.updates.leftDrawer === 'boolean'
      ? payload.updates.leftDrawer
      : !state.leftDrawerOpen

    commit('SET_LEFT_DRAWER', next)
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
